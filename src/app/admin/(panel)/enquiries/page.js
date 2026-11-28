import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { listEnquiries, STATUSES } from "@/lib/leads";
import { getDict } from "@/lib/i18n";
import { updateEnquiryAction } from "../../actions";
import Flash from "@/components/admin/Flash";

export const dynamic = "force-dynamic";
export const metadata = { title: "Enquiries" };

const when = (iso) => (iso ? new Date(iso).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "");
const INTERESTS = getDict("en").form.interests;
const LABEL = { new: "New", called: "Called", meeting: "Meeting fixed", client: "Became a client", closed: "Closed" };

export default async function EnquiriesPage({ searchParams }) {
  await requireAdmin();
  const { msg, status } = await searchParams;
  const all = await listEnquiries();
  const rows = STATUSES.includes(status) ? all.filter((r) => r.status === status) : all;
  const counts = Object.fromEntries(STATUSES.map((s) => [s, all.filter((r) => r.status === s).length]));
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black">Website enquiries</h1>
          <p className="text-sm text-slate-500">Every check-up request from the website, newest first. {all.length} in all.</p>
        </div>
        <a href="/admin/export" download className="admin-btn">Download CSV</a>
      </div>
      <Flash message={msg} />
      <div className="flex flex-wrap gap-2 text-sm">
        <Link href={"/admin/enquiries"} className={`rounded-full px-3 py-1 font-bold ${!status ? "bg-slate-900 text-white" : "bg-white text-slate-600"}`}>All ({all.length})</Link>
        {STATUSES.map((s) => (
          <Link key={s} href={`/admin/enquiries?status=${s}`} className={`rounded-full px-3 py-1 font-bold ${status === s ? "bg-slate-900 text-white" : "bg-white text-slate-600"}`}>
            {LABEL[s]} ({counts[s]})
          </Link>
        ))}
      </div>
      {rows.length === 0 ? <p className="admin-card text-slate-500">No enquiries here yet.</p> : null}
      <div className="space-y-3">
        {rows.map((record) => {
          const e = record.enquiry || {};
          return (
            <form key={record.id} id={record.id} action={updateEnquiryAction} className="admin-card grid gap-4 md:grid-cols-[1.2fr_1fr_1.3fr]">
              <input type="hidden" name="id" value={record.id} />
              <div>
                <p className="text-xs text-slate-500">{when(record.receivedAt)} · {e.lang === "hi" ? "Hindi page" : "English page"}</p>
                <p className="text-lg font-black">{e.name}</p>
                <p className="font-bold">
                  <a href={`tel:+${e.phone}`} className="text-brand-700">+{e.phone}</a> ·{" "}
                  <a href={`https://wa.me/${e.phone}`} target="_blank" rel="noreferrer" className="text-[#178a45]">WhatsApp</a>
                </p>
                {e.email ? <p className="text-sm text-slate-600">{e.email}</p> : null}
              </div>
              <div className="space-y-1 text-sm">
                <p><span className="font-bold">Wants:</span> {INTERESTS[e.interest] || e.interest}</p>
                {e.context ? <p><span className="font-bold">From:</span> {e.context}</p> : null}
                {e.message ? <p className="whitespace-pre-line rounded-lg bg-slate-50 p-2 text-slate-700">{e.message}</p> : null}
                <p className="text-xs text-slate-500">
                  Contact consent: yes · WhatsApp updates: {e.consent?.whatsappUpdates ? "yes" : "no"} · page {e.page || "-"}
                </p>
              </div>
              <div className="space-y-2">
                <select name="status" defaultValue={record.status} className="admin-input">
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>{LABEL[s]}</option>
                  ))}
                </select>
                <textarea name="notes" defaultValue={record.notes || ""} rows={2} placeholder="Notes (who called, next step)" className="admin-input" />
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-400">{record.updatedBy ? `by ${record.updatedBy}, ${when(record.updatedAt)}` : ""}</span>
                  <button type="submit" className="admin-btn-primary">Save</button>
                </div>
              </div>
            </form>
          );
        })}
      </div>
    </div>
  );
}
