import { getDict } from "@/lib/i18n";
import { PageHero, CtaBand } from "@/components/site/Blocks";
import Calculators from "@/components/site/Calculators";
import Disclaimers from "@/components/site/Disclaimers";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  return { title: t.goals.title, description: t.goals.lead };
}

// Links like /goals?tab=goal&goal=retirement (from the goal cards) open that calculator.
export default async function GoalsPage({ params, searchParams }) {
  const { lang } = await params;
  const { tab, goal } = await searchParams;
  const t = getDict(lang);
  return (
    <>
      <PageHero eyebrow={t.goals.eyebrow} title={t.goals.title} lead={t.goals.lead}>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {t.goals.list.map((goal) => (
            <a key={goal.key} href={`?tab=goal&goal=${goal.key}#calculators`} className="rounded-2xl border border-brand-100 bg-white p-4 transition hover:border-brand-600">
              <p className="font-extrabold text-brand-900">{goal.title}</p>
              <p className="text-sm text-muted">{goal.text}</p>
            </a>
          ))}
        </div>
      </PageHero>
      <section id="calculators" className="section scroll-mt-16">
        <div className="wrap space-y-6">
          <Calculators key={`${tab}-${goal}`} t={t} lang={lang} initialTab={typeof tab === "string" ? tab : "sip"} initialGoal={typeof goal === "string" ? goal : "education"} />
          <Disclaimers t={t} only={["mf", "general"]} />
        </div>
      </section>
      <CtaBand t={t} />
    </>
  );
}
