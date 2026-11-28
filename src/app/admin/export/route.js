import { currentAdmin } from "@/lib/auth";
import { listEnquiries } from "@/lib/leads";

const cell = (value) => {
  let text = String(value ?? "");
  if (/^[=+\-@]/.test(text)) text = `'${text}`; // no formulas when opened in Excel
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

/** All enquiries as a CSV for Excel (signed-in staff only). */
export async function GET() {
  if (!(await currentAdmin())) return new Response("Sign in first", { status: 401 });
  const rows = await listEnquiries();
  const head = ["received", "name", "phone", "email", "interest", "message", "language", "from", "whatsapp_updates", "status", "notes"];
  const lines = rows.map((r) => {
    const e = r.enquiry || {};
    return [r.receivedAt, e.name, `+${e.phone}`, e.email, e.interest, e.message, e.lang, e.context, e.consent?.whatsappUpdates ? "yes" : "no", r.status, r.notes].map(cell).join(",");
  });
  const body = "﻿" + [head.join(","), ...lines].join("\r\n");
  return new Response(body, {
    headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="profitway-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`, "cache-control": "no-store" },
  });
}
