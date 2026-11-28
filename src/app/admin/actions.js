"use server";
// Every admin change goes through these server actions; each checks the session first.
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { endSession, requireAdmin, startSession } from "@/lib/auth";
import { AdminError, burnTime, findAdmin, setPassword, verifyPassword } from "@/lib/adminStore.mjs";
import { updateEnquiry } from "@/lib/leads";
import { clientIp, rateLimit } from "@/lib/rateLimit";

const safeNext = (value) => {
  const next = String(value || "");
  return next.startsWith("/admin") && !next.startsWith("/admin/login") && !next.includes("//") ? next : "/admin";
};

export async function loginAction(_previous, formData) {
  const username = String(formData.get("username") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  const ip = clientIp(await headers());
  const byIp = rateLimit(`login-ip:${ip}`, { limit: 10, windowMs: 15 * 60 * 1000 });
  const byUser = rateLimit(`login-user:${username}`, { limit: 6, windowMs: 15 * 60 * 1000 });
  if (!byIp.ok || !byUser.ok) return { error: "Too many tries. Wait 15 minutes and try again.", username };
  if (!username || !password) return { error: "Enter your username and password.", username };
  const user = await findAdmin(username);
  const ok = user ? await verifyPassword(password, user.hash) : (await burnTime(password), false);
  if (!ok) {
    console.warn(`[admin] failed sign-in for "${username.slice(0, 40)}" from ${ip}`);
    return { error: "Wrong username or password.", username };
  }
  await startSession(user);
  console.log(`[admin] ${user.username} signed in from ${ip}`);
  redirect(safeNext(formData.get("next")));
}

export async function logoutAction() {
  await endSession();
  redirect("/admin/login");
}

export async function changePasswordAction(_previous, formData) {
  const admin = await requireAdmin();
  const current = String(formData.get("current") || "");
  const next = String(formData.get("next") || "");
  const again = String(formData.get("again") || "");
  if (!rateLimit(`pw:${admin.username}`, { limit: 6, windowMs: 15 * 60 * 1000 }).ok) return { error: "Too many tries. Wait 15 minutes." };
  const user = await findAdmin(admin.username);
  if (!user || !(await verifyPassword(current, user.hash))) return { error: "Your current password is not right." };
  if (next !== again) return { error: "The two new passwords differ." };
  if (next === current) return { error: "Choose a password different from the current one." };
  try {
    await setPassword(admin.username, next);
  } catch (error) {
    if (error instanceof AdminError) return { error: error.message };
    throw error;
  }
  await startSession(await findAdmin(admin.username));
  console.log(`[admin] ${admin.username} changed their password`);
  return { ok: true };
}

/** Status and notes on one enquiry, from the enquiries list. */
export async function updateEnquiryAction(formData) {
  const admin = await requireAdmin();
  const id = String(formData.get("id") || "");
  try {
    await updateEnquiry(id, { status: String(formData.get("status") || ""), notes: String(formData.get("notes") ?? "") }, admin.username);
  } catch (error) {
    console.error("[admin] enquiry update failed", id, error?.message);
    redirect("/admin/enquiries?msg=Could+not+save+that+change");
  }
  revalidatePath("/admin/enquiries");
  redirect(`/admin/enquiries?msg=Saved#${id}`);
}
