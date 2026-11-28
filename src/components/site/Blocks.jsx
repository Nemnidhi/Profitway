import Link from "next/link";
import { PhoneIcon } from "lucide-react";
import { SITE } from "@/lib/site.mjs";

export function SectionHead({ eyebrow, title, lead, center = false }) {
  return (
    <div className={`mb-10 max-w-3xl space-y-3 ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="h2">{title}</h2>
      {lead ? <p className="lead">{lead}</p> : null}
    </div>
  );
}

export function PageHero({ eyebrow, title, lead, children }) {
  return (
    <section className="border-b border-brand-100 bg-gradient-to-b from-brand-50 to-paper">
      <div className="wrap py-14 sm:py-20">
        <div className="max-w-3xl space-y-4">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="h1">{title}</h1>
          {lead ? <p className="lead">{lead}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}

export function CtaBand({ t }) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="flex flex-col items-start gap-6 rounded-3xl bg-brand-800 p-8 text-white sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-3xl font-extrabold">{t.home.ctaTitle}</h2>
            <p className="text-brand-100">{t.home.ctaText}</p>
            <p className="text-sm text-gold-400">{t.common.free}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={`/${t.lang}/contact`} className="btn-gold">
              {t.common.book}
            </Link>
            <a href={`tel:${SITE.phone}`} className="btn border border-white/30 text-white hover:bg-white/10">
              <PhoneIcon className="h-4 w-4" aria-hidden="true" />
              {t.common.call}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
