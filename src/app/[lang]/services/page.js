import Link from "next/link";
import { CheckIcon } from "lucide-react";
import { getDict } from "@/lib/i18n";
import { SITE } from "@/lib/site.mjs";
import { PageHero, SectionHead, CtaBand } from "@/components/site/Blocks";
import Disclaimers from "@/components/site/Disclaimers";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  return { title: t.nav.services, description: t.services.lead };
}

export default async function ServicesPage({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  const s = t.services;
  const ins = s.insurance;
  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} lead={s.lead}>
        <div className="mt-8 flex flex-wrap gap-2">
          {[["#insurance", ins.eyebrow], ["#mutual-funds", s.mf.eyebrow], ["#home", s.property.eyebrow]].map(([href, label]) => (
            <a key={href} href={href} className="rounded-full border border-brand-700/20 bg-white px-4 py-2 text-sm font-bold text-brand-800 hover:bg-brand-50">
              {label}
            </a>
          ))}
        </div>
      </PageHero>

      <section id="insurance" className="section scroll-mt-16">
        <div className="wrap">
          <SectionHead eyebrow={ins.eyebrow} title={ins.title} lead={ins.lead} />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ins.plans.map((plan) => (
              <div key={plan.title} className="card space-y-3">
                <h3 className="text-lg font-extrabold text-brand-900">{plan.title}</h3>
                <p>
                  <span className="block text-xs font-bold uppercase tracking-wider text-brand-700">{ins.goodLabel}</span>
                  {plan.good}
                </p>
                <p>
                  <span className="block text-xs font-bold uppercase tracking-wider text-gold-700">{ins.watchLabel}</span>
                  {plan.watch}
                </p>
                <p className="rounded-lg bg-brand-50 px-3 py-2 text-sm">
                  <span className="font-bold text-brand-800">{ins.fitLabel}:</span> {plan.fit}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 rounded-xl bg-gold-100/60 p-4 font-semibold text-brand-900">{ins.freeLook}</p>
          {SITE.irdai ? <p className="mt-3 text-sm text-muted">{t.documents.registrations.irdai}: {SITE.irdai}</p> : null}
          <div className="mt-6">
            <Disclaimers t={t} only={["insurance"]} />
          </div>
        </div>
      </section>

      <section id="mutual-funds" className="section scroll-mt-16 bg-white">
        <div className="wrap">
          <SectionHead eyebrow={s.mf.eyebrow} title={s.mf.title} lead={s.mf.lead} />
          <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
            <ul className="space-y-4">
              {s.mf.points.map((point) => (
                <li key={point} className="flex gap-3 text-lg">
                  <CheckIcon className="mt-1 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                  {point}
                </li>
              ))}
              <li>
                <Link href={`/${lang}/goals?tab=sip#calculators`} className="btn-primary mt-2">
                  {s.mf.calcLink}
                </Link>
              </li>
            </ul>
            <div>
              <h3 className="mb-3 text-xl font-extrabold text-brand-900">{s.mf.tableTitle}</h3>
              <div className="overflow-x-auto rounded-2xl border border-brand-100">
                <table className="w-full min-w-[520px] text-left">
                  <thead className="bg-brand-800 text-white">
                    <tr>
                      {s.mf.tableHead.map((head) => (
                        <th key={head} className="px-4 py-3 text-sm font-bold">{head}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-100 bg-paper">
                    {s.mf.table.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, i) => (
                          <td key={cell} className={`px-4 py-3 ${i === 0 ? "font-bold text-brand-900" : "text-ink/85"}`}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm text-muted">{s.mf.tableNote}</p>
            </div>
          </div>
          <div className="mt-8">
            <Disclaimers t={t} only={["mf"]} />
          </div>
        </div>
      </section>

      <section id="home" className="section scroll-mt-16">
        <div className="wrap">
          <SectionHead eyebrow={s.property.eyebrow} title={s.property.title} lead={s.property.lead} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.property.steps.map((step, i) => (
              <div key={step.title} className="card">
                <span className="text-3xl font-extrabold text-gold-500">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-extrabold text-brand-900">{step.title}</h3>
                <p className="mt-1 text-muted">{step.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-4 rounded-2xl bg-brand-800 p-6 text-white sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-lg">{s.property.note}</p>
            <Link href={`/${lang}/goals?tab=home#calculators`} className="btn-gold shrink-0">
              {s.property.calcLink}
            </Link>
          </div>
          {SITE.rera ? <p className="mt-3 text-sm text-muted">{t.documents.registrations.rera}: {SITE.rera}</p> : null}
          <div className="mt-6">
            <Disclaimers t={t} only={["property"]} />
          </div>
        </div>
      </section>

      <CtaBand t={t} />
    </>
  );
}
