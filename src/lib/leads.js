// Website enquiries, kept on this server: DATA_DIR/leads/<id>.json (outside the code, never in git).
// The staff list is /admin/enquiries. When Profitway's client system (proposal, Phase 1) is live,
// the same records are sent on to it from here.
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { DATA_DIR } from "./adminStore.mjs";

const DIR = path.join(DATA_DIR, "leads");

export const INTERESTS = ["checkup", "insurance", "sip", "home", "emergency", "education", "retirement", "other"];
export const STATUSES = ["new", "called", "meeting", "client", "closed"];

export class LeadError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
}

const text = (value, max) => String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);

/** A 10-digit Indian mobile as 91XXXXXXXXXX, or "". */
export function cleanPhone(value) {
  let digits = String(value || "").replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  return /^[6-9]\d{9}$/.test(digits) ? `91${digits}` : "";
}

/** Checks the form. Throws LeadError("name" | "phone" | "email" | "consent"). */
export function cleanEnquiry(body) {
  const name = text(body?.name, 120);
  if (name.length < 2) throw new LeadError("name");
  const phone = cleanPhone(body?.phone);
  if (!phone) throw new LeadError("phone");
  const email = text(body?.email, 160).toLowerCase();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new LeadError("email");
  // Contact consent is required (DPDP: a clear purpose, an explicit tick); the box starts unticked.
  if (body?.consent !== true) throw new LeadError("consent");
  const interest = INTERESTS.includes(body?.interest) ? body.interest : "checkup";
  return {
    name,
    phone,
    email,
    interest,
    message: String(body?.message ?? "").replace(/\r\n/g, "\n").trim().slice(0, 1000),
    lang: body?.lang === "hi" ? "hi" : "en",
    page: text(body?.page, 200).startsWith("/") ? text(body?.page, 200) : "",
    // From a calculator or the risk check, e.g. "risk:moderate"
    context: text(body?.context, 120),
    consent: { contact: true, whatsappUpdates: body?.marketing === true, at: new Date().toISOString(), text: text(body?.consentText, 400) },
  };
}

function newId() {
  const stamp = new Date().toISOString().replace(/[-:TZ.]/g, "").slice(0, 14);
  return `web_${stamp}_${crypto.randomBytes(5).toString("hex")}`;
}

async function writeJson(file, data) {
  const tmp = `${file}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(data, null, 1), { mode: 0o600 });
  await fs.rename(tmp, file);
}

export async function saveEnquiry(enquiry, meta = {}) {
  await fs.mkdir(DIR, { recursive: true });
  const id = newId();
  await writeJson(path.join(DIR, `${id}.json`), { id, receivedAt: new Date().toISOString(), status: "new", notes: "", enquiry, meta });
  return id;
}

export async function listEnquiries() {
  let names = [];
  try {
    names = (await fs.readdir(DIR)).filter((n) => n.endsWith(".json")).sort().reverse();
  } catch {
    return [];
  }
  const rows = await Promise.all(names.map((n) => fs.readFile(path.join(DIR, n), "utf8").then(JSON.parse).catch(() => null)));
  return rows.filter(Boolean);
}

export async function updateEnquiry(id, { status, notes }, by) {
  if (!/^web_\d{14}_[0-9a-f]{10}$/.test(String(id))) throw new LeadError("id");
  const file = path.join(DIR, `${id}.json`);
  const record = JSON.parse(await fs.readFile(file, "utf8"));
  if (STATUSES.includes(status)) record.status = status;
  if (typeof notes === "string") record.notes = notes.slice(0, 2000);
  record.updatedAt = new Date().toISOString();
  record.updatedBy = by;
  await writeJson(file, record);
  return record;
}
