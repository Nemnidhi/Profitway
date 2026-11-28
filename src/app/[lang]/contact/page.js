import { CheckIcon, ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import { getDict } from "@/lib/i18n";
import { SITE, waLink } from "@/lib/site.mjs";
import LeadForm from "@/components/site/LeadForm";
import OpenNow from "@/components/site/OpenNow";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  return { title: t.nav.contact, description: t.contact.lead };
}

const INTEREST_FROM = { "risk-conservative": "sip", "risk-moderate": "sip", "risk-aggressive": "sip" };

export default async function ContactPage({ params, searchParams }) {
  const { lang } = await params;
  const { from } = await searchParams;
  const t = getDict(lang);
  const c = t.contact;
  const context = typeof from === "string" ? from.slice(0, 60) : "";
  return (
    <section className="bg-gradient-to-b from-brand-50 to-paper">
      <div className="wrap grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.15fr]">
        <div className="space-y-6">
          <div className="space-y-4">
            <p className="eyebrow">{c.eyebrow}</p>
            <h1 className="h1">{c.title}</h1>
            <p className="lead">{c.lead}</p>
          </div>
          <ul className="space-y-2">
            {c.points.map((point) => (
              <li key={point} className="flex gap-2 text-lg font-semibold text-brand-900">
                <CheckIcon className="mt-1 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <div className="card space-y-5">
            <h2 className="text-xl font-extrabold text-brand-900">{c.other}</h2>
            <div className="flex gap-3">
              <PhoneIcon className="mt-1 h-5 w-5 shrink-0 text-gold-500" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-muted">{c.phone}</p>
                <a href={`tel:${SITE.phone}`} className="text-lg font-bold text-brand-900">{SITE.phoneDisplay}</a>
                <a href={waLink(t.common.whatsappText)} target="_blank" rel="noreferrer" className="ml-3 text-sm font-bold text-[#178a45] underline">
                  {t.common.whatsapp}
                </a>
              </div>
            </div>
            <div className="flex gap-3">
              <MailIcon className="mt-1 h-5 w-5 shrink-0 text-gold-500" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-muted">{c.email}</p>
                <a href={`mailto:${SITE.email}`} className="break-all font-bold text-brand-900">{SITE.email}</a>
              </div>
            </div>
            <div className="flex gap-3">
              <MapPinIcon className="mt-1 h-5 w-5 shrink-0 text-gold-500" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold text-muted">{c.location}</p>
                <p className="font-bold text-brand-900">{SITE.office}</p>
                <a href={SITE.mapsUrl} target="_blank" rel="noreferrer" className="text-sm font-bold text-brand-700 underline">{c.map}</a>
              </div>
            </div>
            <div className="flex gap-3">
              <ClockIcon className="mt-1 h-5 w-5 shrink-0 text-gold-500" aria-hidden="true" />
              <div className="space-y-1">
                <p className="flex flex-wrap items-center gap-2 text-sm font-bold text-muted">
                  {c.hours} <OpenNow hours={SITE.hours} openLabel={c.openNow} closedLabel={c.closedNow} />
                </p>
                {c.hoursLines.map((line) => (
                  <p key={line} className="font-semibold text-brand-900">{line}</p>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-sm font-bold text-muted">{c.follow}</p>
              <div className="flex flex-wrap gap-2">
                {SITE.social.map((s) => (
                  <a key={s.key} href={s.url} target="_blank" rel="noreferrer" className="rounded-full border border-brand-100 bg-paper px-3 py-1.5 text-sm font-bold text-brand-800 hover:bg-brand-50">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="card h-fit p-6 sm:p-8 lg:sticky lg:top-24">
          <h2 className="text-2xl font-extrabold text-brand-900">{c.formTitle}</h2>
          <p className="mb-6 mt-1 text-muted">{c.formLead}</p>
          <LeadForm t={t} lang={lang} interest={INTEREST_FROM[context] || ""} context={context} />
        </div>
      </div>
    </section>
  );
}
