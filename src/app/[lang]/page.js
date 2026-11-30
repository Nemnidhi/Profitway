import Link from "next/link";
import { ArrowRightIcon, HomeIcon, PiggyBankIcon, QuoteIcon, ShieldCheckIcon, SproutIcon, TrendingUpIcon, UmbrellaIcon } from "lucide-react";
import { getDict } from "@/lib/i18n";
import { SectionHead, CtaBand } from "@/components/site/Blocks";
import GoalArt from "@/components/site/GoalArt";
import { photo } from "@/lib/photos";

const STEP_ICONS = [PiggyBankIcon, ShieldCheckIcon, SproutIcon];
const PILLAR = { insurance: { icon: UmbrellaIcon, anchor: "#insurance" }, mf: { icon: TrendingUpIcon, anchor: "#mutual-funds" }, property: { icon: HomeIcon, anchor: "#home" } };
// Where each goal story's link goes: the goal planner for savings goals, the services page for cover.
const STORY_LINK = {
  education: "/goals?tab=goal&goal=education#calculators",
  marriage: "/goals?tab=goal&goal=marriage#calculators",
  retirement: "/goals?tab=goal&goal=retirement#calculators",
  health: "/services#insurance",
  life: "/goals?tab=cover#calculators",
  home: "/goals?tab=home#calculators",
  emergency: "/goals?tab=goal&goal=emergency#calculators",
  business: "/services#insurance",
};

export default async function HomePage({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  const h = t.home;
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-gold-400/20" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-8 top-24 h-72 w-72 rounded-full border border-white/10" aria-hidden="true" />
        <div className="wrap relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-6">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-gold-400">{h.eyebrow}</p>
            <p className="text-2xl font-bold text-brand-100">{h.tagline}</p>
            <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">{h.title}</h1>
            <p className="max-w-xl text-lg leading-relaxed text-brand-100">{h.lead}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href={`/${lang}/contact`} className="btn-gold">
                {t.common.book}
              </Link>
              <Link href={`/${lang}/services`} className="btn border border-white/30 text-white hover:bg-white/10">
                {h.secondary}
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {h.facts.map((fact) => (
              <div key={fact.label} className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur">
                <p className="text-3xl font-extrabold text-gold-400 sm:text-4xl">{fact.value}</p>
                <p className="mt-1 text-sm text-brand-100">{fact.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead title={h.stepsTitle} />
          <div className="grid gap-5 md:grid-cols-3">
            {h.steps.map((step, i) => {
              const Icon = STEP_ICONS[i];
              return (
                <div key={step.title} className="card relative">
                  <span className="absolute right-6 top-5 text-5xl font-extrabold text-brand-50">0{i + 1}</span>
                  <Icon className="h-9 w-9 text-gold-500" aria-hidden="true" />
                  <h3 className="mt-4 text-xl font-extrabold text-brand-900">{step.title}</h3>
                  <p className="mt-2 text-muted">{step.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <SectionHead eyebrow={h.pillarsEyebrow} title={h.pillarsTitle} />
          <div className="grid gap-5 md:grid-cols-3">
            {h.pillars.map((pillar) => {
              const { icon: Icon, anchor } = PILLAR[pillar.key];
              return (
                <Link key={pillar.key} href={`/${lang}/services${anchor}`} className="card group flex flex-col bg-paper transition hover:border-brand-600">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-800 text-gold-400">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-xl font-extrabold text-brand-900">{pillar.title}</h3>
                  <p className="mt-2 flex-1 text-muted">{pillar.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1 font-bold text-brand-700 group-hover:gap-2">
                    {pillar.link} <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow={h.goalsEyebrow} title={h.goalsTitle} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.goals.list.map((goal) => (
              <Link key={goal.key} href={`/${lang}/goals?tab=goal&goal=${goal.key}#calculators`} className="card group transition hover:border-brand-600">
                <h3 className="text-lg font-extrabold text-brand-900">{goal.title}</h3>
                <p className="mt-1 text-muted">{goal.text}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand-700 group-hover:gap-2">
                  {h.goalsCta} <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow={h.whyEyebrow} title={h.whyTitle} />
          <div className="grid gap-5 sm:grid-cols-2">
            {h.why.map((item) => (
              <div key={item.title} className="card">
                <h3 className="text-lg font-extrabold text-brand-900">{item.title}</h3>
                <p className="mt-1 text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <SectionHead eyebrow={h.storiesEyebrow} title={h.storiesTitle} lead={h.storiesLead} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {h.stories.map((story) => {
              const picture = photo(`goal-${story.key}`);
              return (
                <article key={story.key} className="flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-paper">
                  <div className="relative aspect-[3/2] overflow-hidden">
                    {picture ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={picture} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <GoalArt kind={story.key} className="h-full w-full" />
                    )}
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-bold text-brand-800">{h.storiesExample}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-extrabold text-brand-900">{story.title}</h3>
                    <p className="mt-2 flex-1 text-muted">
                      <QuoteIcon className="mr-1 inline h-4 w-4 -translate-y-0.5 text-gold-500" aria-hidden="true" />
                      {story.text}
                    </p>
                    <Link href={`/${lang}${STORY_LINK[story.key]}`} className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-700 hover:gap-2">
                      {h.storiesCta} <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-6 text-sm text-muted">{h.storiesNote}</p>
        </div>
      </section>

      <CtaBand t={t} />
    </>
  );
}
