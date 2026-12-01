import Link from "next/link";
import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import { NAV } from "@/lib/i18n";
import { SITE } from "@/lib/site.mjs";
import Disclaimers from "./Disclaimers";

export default function Footer({ t, logo }) {
  const lang = t.lang;
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto bg-brand-900 text-brand-50">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          {logo ? (
            <div className="inline-block rounded-2xl bg-paper p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logo} alt="Profitway Investment" className="h-36 w-auto" />
            </div>
          ) : (
            <p className="text-2xl font-extrabold text-white">Profitway</p>
          )}
          <p className="font-bold text-white">{SITE.legalName}</p>
          <p className="font-semibold italic text-gold-400">{t.home.tagline}</p>
          <p className="max-w-sm text-brand-100/80">{t.footer.about}</p>
          <p className="text-brand-100/80">“{t.home.title}”</p>
        </div>
        <div>
          <p className="mb-3 font-bold text-white">{t.footer.links}</p>
          <ul className="space-y-2 text-brand-100/85">
            {NAV.map((item) => (
              <li key={item.key}>
                <Link href={`/${lang}${item.path}`} className="hover:text-white">
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
            <li>
              <Link href={`/${lang}/privacy`} className="hover:text-white">
                {t.footer.legal}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-3 font-bold text-white">{t.footer.contact}</p>
          <ul className="space-y-3 text-brand-100/85">
            <li className="flex gap-2">
              <PhoneIcon className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
              <a href={`tel:${SITE.phone}`} className="hover:text-white">{SITE.phoneDisplay}</a>
            </li>
            <li className="flex gap-2">
              <MailIcon className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
              <a href={`mailto:${SITE.email}`} className="break-all hover:text-white">{SITE.email}</a>
            </li>
            <li className="flex gap-2">
              <MapPinIcon className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
              <a href={SITE.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-white">{SITE.office}</a>
            </li>
            {t.contact.hoursLines.map((line) => (
              <li key={line} className="text-sm">{line}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap space-y-4 py-8 text-sm text-brand-100/75">
          <p className="font-semibold text-brand-50">
            {SITE.legalName} · CIN {SITE.cin}
            <br />
            {t.documents.registrations.arn} · {SITE.arn}
            {SITE.euin ? ` · EUIN ${SITE.euin}` : ""}
            {SITE.irdai ? <><br />{t.documents.registrations.irdai}: {SITE.irdai}</> : null}
            {SITE.rera ? <><br />{t.documents.registrations.rera}: {SITE.rera}</> : null}
          </p>
          <Disclaimers t={t} compact />
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <p>© {year} {SITE.legalName}. {t.footer.rights}</p>
            <Link href="/admin/login" className="text-brand-100/50 hover:text-white" prefetch={false}>
              {t.footer.admin}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
