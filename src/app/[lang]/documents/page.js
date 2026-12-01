import { BadgeCheckIcon, MapPinIcon } from "lucide-react";
import { getDict } from "@/lib/i18n";
import { SITE } from "@/lib/site.mjs";
import { PageHero, SectionHead, CtaBand } from "@/components/site/Blocks";
import Photo from "@/components/site/Photo";
import { photo } from "@/lib/photos";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  return { title: t.documents.title, description: t.documents.lead };
}

export default async function DocumentsPage({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  const d = t.documents;
  const regs = [
    ["cin", SITE.cin],
    ["arn", SITE.arn],
    ["euin", SITE.euin],
    ["irdai", SITE.irdai],
    ["rera", SITE.rera],
  ].filter(([, value]) => value);
  return (
    <>
      <PageHero eyebrow={d.eyebrow} title={d.title} lead={d.lead} />

      <section className="section">
        <div className="wrap space-y-10">
          {/* Document scans: public/images/doc-<key>.* (arn, nism, iso, startup, mca, trademark, pledge). Each opens full size. */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {d.items.map((item) => {
              const full = photo(`doc-${item.key}`);
              const scan = <Photo name={`doc-${item.key}`} alt={item.title} aspect="aspect-[3/4]" placeholder={item.title} contain sizes="(min-width: 1024px) 25vw, 50vw" className="bg-paper" />;
              return (
                <div key={item.key} className="card flex flex-col gap-4 p-4">
                  {full ? (
                    <a href={full} target="_blank" rel="noreferrer" title={d.open} className="block transition hover:opacity-90">
                      {scan}
                    </a>
                  ) : (
                    scan
                  )}
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-bold text-brand-700">
                    <BadgeCheckIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.status}
                  </span>
                  <h3 className="mt-2 text-lg font-extrabold text-brand-900">{item.title}</h3>
                  <p className="text-sm text-muted">{item.by}</p>
                </div>
              </div>
              );
            })}
          </div>
          <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            <div className="card">
              <h2 className="text-xl font-extrabold text-brand-900">{d.registrationsTitle}</h2>
              <dl className="mt-4 divide-y divide-brand-100">
                {regs.map(([key, value]) => (
                  <div key={key} className="flex flex-wrap justify-between gap-2 py-2.5">
                    <dt className="text-muted">{d.registrations[key]}</dt>
                    <dd className="font-bold text-brand-900">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <p className="self-center rounded-2xl bg-gold-100/60 p-6 text-lg font-semibold leading-relaxed text-brand-900">{d.verify}</p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <SectionHead eyebrow={d.trustEyebrow} title={d.trustTitle} lead={d.trustLead} />
          <div className="grid gap-8 lg:grid-cols-2">
            {SITE.directors.map((director) => {
              const person = d.people[director.key];
              return (
                <article key={director.key} className="grid gap-6 rounded-3xl border border-brand-100 bg-paper p-5 sm:grid-cols-[220px_1fr] sm:p-6">
                  <Photo name={director.photo} alt={director.name} aspect="aspect-[4/5]" placeholder={director.name} sizes="240px" className="w-full max-w-[240px]" />
                  <div className="space-y-3">
                    <p className="text-sm font-bold uppercase tracking-wider text-gold-700">{person.role}</p>
                    <h3 className="text-2xl font-extrabold text-brand-900">{director.name}</h3>
                    {director.arn ? <p className="inline-block rounded-full bg-brand-800 px-3 py-0.5 text-xs font-bold text-gold-400">AMFI {director.arn}</p> : null}
                    <p className="leading-relaxed text-ink/85">{person.text}</p>
                    <ul className="space-y-1 text-sm text-muted">
                      {person.facts.map((fact, i) => (
                        <li key={fact} className="flex gap-2">
                          {i === 0 ? <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> : <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" aria-hidden="true" />}
                          {fact}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand t={t} />
    </>
  );
}
