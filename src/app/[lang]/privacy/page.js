import { getDict } from "@/lib/i18n";
import { SITE } from "@/lib/site.mjs";
import { PageHero } from "@/components/site/Blocks";
import Disclaimers from "@/components/site/Disclaimers";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: getDict(lang).footer.legal };
}

export default async function PrivacyPage({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  const p = t.privacy;
  return (
    <>
      <PageHero eyebrow={t.footer.legal} title={p.title} lead={p.updated} />
      <section className="section">
        <div className="wrap max-w-3xl space-y-8">
          {p.sections.map((s) => (
            <div key={s.h}>
              <h2 className="text-xl font-extrabold text-brand-900">{s.h}</h2>
              <p className="mt-2 text-lg leading-relaxed text-ink/85">{s.p}</p>
            </div>
          ))}
          <div className="card">
            <h2 className="text-xl font-extrabold text-brand-900">{p.contact}</h2>
            <p className="mt-2">
              {SITE.legalName}
              <br />
              {SITE.office}
              <br />
              <a href={`mailto:${SITE.email}`} className="font-bold text-brand-700">{SITE.email}</a> · <a href={`tel:${SITE.phone}`} className="font-bold text-brand-700">{SITE.phoneDisplay}</a>
            </p>
          </div>
          <div id="disclaimers">
            <h2 className="mb-3 text-xl font-extrabold text-brand-900">{t.disclaimers.title}</h2>
            <Disclaimers t={t} />
          </div>
        </div>
      </section>
    </>
  );
}
