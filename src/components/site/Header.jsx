"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LanguagesIcon, MenuIcon, PhoneIcon, XIcon } from "lucide-react";
import { switchPath } from "@/lib/site.mjs";

const remember = (lang) => {
  document.cookie = `pw_lang=${lang}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
};

export default function Header({ lang, nav, items, phone, phoneDisplay, mark, tagline, legalName }) {
  const pathname = usePathname();
  // The menu belongs to the page it was opened on, so it closes by itself when the page changes.
  const [openOn, setOpenOn] = useState(null);
  const open = openOn === pathname;
  const other = lang === "en" ? "hi" : "en";
  const active = (path) => (path ? pathname.startsWith(`/${lang}${path}`) : pathname === `/${lang}`);

  // Both languages side by side, the current one filled in, right next to the logo on every screen
  // (the client found it hidden inside the phone menu). A plain link, so the switch is a full page
  // load that works in any browser, WhatsApp's own included.
  const switcher = (
    <span className="inline-flex shrink-0 items-center rounded-full border border-brand-700/25 bg-white p-0.5 text-[13px] font-bold" title={nav.switchTitle}>
      <LanguagesIcon className="mx-1 hidden h-4 w-4 text-brand-700 sm:block" aria-hidden="true" />
      {[["en", "EN"], ["hi", "हिंदी"]].map(([code, label]) =>
        code === lang ? (
          <span key={code} lang={code} aria-current="true" className="rounded-full bg-brand-800 px-2 py-1 text-white sm:px-2.5">
            {label}
          </span>
        ) : (
          <a key={code} href={switchPath(pathname, code)} hrefLang={code} lang={code} onClick={() => remember(code)} className="rounded-full px-2 py-1 text-brand-800 hover:bg-brand-50 sm:px-2.5">
            {label}
          </a>
        ),
      )}
    </span>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-brand-100 bg-paper/95 backdrop-blur">
      <div className="bg-brand-900 text-center text-[11px] font-semibold tracking-wide text-gold-400 sm:text-xs">
        <p className="wrap py-1 leading-tight">{legalName}</p>
      </div>
      <div className="wrap flex h-16 items-center justify-between gap-2 sm:gap-4">
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-3">
        <Link href={`/${lang}`} className="flex min-w-0 items-center gap-1.5 sm:gap-2" aria-label="Profitway">
          {mark ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={mark} alt="" className="h-8 w-auto shrink-0 sm:h-11" />
          ) : (
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-800 text-lg font-extrabold text-gold-400">PW</span>
          )}
          <span className="leading-none">
            <span className="block text-base font-extrabold tracking-tight text-brand-900 sm:text-xl">Profit<span className="text-gold-700">way</span></span>
            <span className="hidden whitespace-nowrap text-[12px] font-semibold italic text-brand-700 sm:block">{tagline}</span>
          </span>
        </Link>
        {switcher}
        </div>
        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main">
          {items.map((item) => (
            <Link key={item.key} href={`/${lang}${item.path}`} className={`whitespace-nowrap rounded-full px-3 py-2 text-[15px] font-semibold transition ${active(item.path) ? "bg-brand-50 text-brand-800" : "text-ink/80 hover:text-brand-800"}`}>
              {nav[item.key]}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 xl:flex">
          <Link href={`/${lang}/contact`} className="btn-primary whitespace-nowrap px-5 py-2.5 text-sm">
            {nav.cta}
          </Link>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 xl:hidden">
          <a href={`tel:${phone}`} aria-label={phoneDisplay} className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand-800 sm:h-10 sm:w-10">
            <PhoneIcon className="h-5 w-5" aria-hidden="true" />
          </a>
          <button type="button" onClick={() => setOpenOn(open ? null : pathname)} aria-expanded={open} aria-controls="mobile-nav" className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-800 text-white sm:h-10 sm:w-10">
            {open ? <XIcon className="h-5 w-5" aria-hidden="true" /> : <MenuIcon className="h-5 w-5" aria-hidden="true" />}
            <span className="sr-only">{open ? nav.close : nav.menu}</span>
          </button>
        </div>
      </div>
      {open ? (
        <div id="mobile-nav" className="border-t border-brand-100 bg-paper xl:hidden">
          <nav className="wrap flex flex-col py-3" aria-label="Main">
            {items.map((item) => (
              <Link key={item.key} href={`/${lang}${item.path}`} className={`rounded-xl px-3 py-3 text-lg font-semibold ${active(item.path) ? "bg-brand-50 text-brand-800" : "text-ink"}`}>
                {nav[item.key]}
              </Link>
            ))}
            <div className="mt-3 flex items-center justify-end gap-3 px-3">
              <Link href={`/${lang}/contact`} className="btn-primary whitespace-nowrap px-5 py-2.5 text-sm">
                {nav.cta}
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
