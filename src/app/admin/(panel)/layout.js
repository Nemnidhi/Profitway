import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { logoutAction } from "../actions";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }) {
  const admin = await requireAdmin();
  return (
    <div>
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-800 font-extrabold text-gold-400">PW</span>
            <span className="font-black">Profitway admin</span>
          </div>
          <nav className="flex flex-wrap items-center gap-4 text-sm font-bold text-slate-600">
            <Link href="/admin/enquiries" className="hover:text-slate-900">Enquiries</Link>
            <Link href="/admin/account" className="hover:text-slate-900">My password</Link>
            <a href="/" target="_blank" rel="noreferrer" className="hover:text-slate-900">Open the website</a>
            <span className="text-slate-400">{admin.name}</span>
            <form action={logoutAction}>
              <button type="submit" className="hover:text-slate-900">Sign out</button>
            </form>
          </nav>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-8">{children}</div>
    </div>
  );
}
