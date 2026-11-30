import { HeartHandshakeIcon, QuoteIcon } from "lucide-react";
import { getDict } from "@/lib/i18n";
import { SectionHead, CtaBand } from "@/components/site/Blocks";
import Photo from "@/components/site/Photo";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  return { title: t.nav.about, description: t.about.lead };
}

export default async function AboutPage({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  const a = t.about;
  return (
    <>
      {/* The cover: the client's collage of the journey (public/images/about-cover.*) */}
      <section className="bg-gradient-to-b from-brand-50 to-paper">
        <div className="wrap space-y-8 py-12 sm:py-16">
          <div className="max-w-3xl space-y-4">
            <p className="eyebrow">{a.eyebrow}</p>
            <h1 className="h1">{a.title}</h1>
            <p className="lead">{a.lead}</p>
          </div>
          <Photo name="about-cover" alt={a.coverAlt} aspect="aspect-[3/2]" placeholder={t.common.photoSoon} sizes="(min-width: 1152px) 1104px, 100vw" priority contain className="bg-white shadow-sm" />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead title={a.chaptersTitle} />
          <ol className="relative space-y-6 border-l-2 border-gold-400/50 pl-6 sm:pl-10">
            {a.chapters.map((chapter, i) => (
              <li key={chapter.title} className="relative">
                <span className="absolute -left-[2.6rem] top-5 flex h-9 w-9 items-center justify-center rounded-full bg-brand-800 text-sm font-extrabold text-gold-400 sm:-left-[3.6rem]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className={`card grid gap-5 sm:grid-cols-[180px_1fr] sm:items-start lg:grid-cols-[220px_1fr] ${i === a.chapters.length - 1 ? "border-gold-400 bg-gold-100/40" : ""}`}>
                  <Photo name={chapter.photo} alt={chapter.title} aspect="aspect-square" placeholder={chapter.title} sizes="(min-width: 1024px) 220px, (min-width: 640px) 180px, 100vw" className="w-full max-w-[320px]" />
                  <div>
                    <p className="text-sm font-bold uppercase tracking-wider text-gold-700">
                      {chapter.tag} · {chapter.when}
                    </p>
                    <h3 className="mt-1 text-xl font-extrabold text-brand-900">{chapter.title}</h3>
                    <p className="mt-2 text-lg leading-relaxed text-ink/85">{chapter.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-12 rounded-3xl bg-brand-800 p-8 text-center text-white sm:p-12">
            <p className="text-2xl font-extrabold text-gold-400 sm:text-3xl">{a.proverb}</p>
            <p className="mt-2 text-brand-100">{a.proverbMeaning}</p>
            <p className="mt-6 text-lg font-bold">{a.motto}</p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <SectionHead title={a.lessonsTitle} />
          <div className="grid gap-5 md:grid-cols-3">
            {a.lessons.map((line) => (
              <figure key={line} className="card bg-paper">
                <QuoteIcon className="h-7 w-7 text-gold-500" aria-hidden="true" />
                <blockquote className="mt-3 text-lg font-semibold leading-relaxed text-brand-900">{line}</blockquote>
                <figcaption className="mt-3 text-sm font-bold text-muted">— Biikash Aagrawal</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="h2">{a.missionTitle}</h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink/85">
              {a.mission.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="card space-y-4 border-gold-400/60">
            <h2 className="text-2xl font-extrabold text-brand-900">{a.promiseTitle}</h2>
            <ul className="space-y-3">
              {a.promise.map((p) => (
                <li key={p} className="flex gap-3 text-lg text-ink/85">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-gold-500" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <SectionHead title={a.gratitudeTitle} lead={a.gratitudeLead} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {a.people.map((person) => (
              <div key={person.name} className="rounded-2xl border border-brand-100 bg-paper p-5">
                <p className="font-extrabold text-brand-900">{person.name}</p>
                <p className="mt-1 text-muted">{person.role}</p>
              </div>
            ))}
            <div className="flex gap-3 rounded-2xl bg-gold-100/60 p-5 sm:col-span-2 lg:col-span-3">
              <HeartHandshakeIcon className="mt-1 h-6 w-6 shrink-0 text-gold-700" aria-hidden="true" />
              <p className="text-lg text-brand-900">{a.jijaji}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="h2">{a.serveTitle}</h2>
            <div className="mt-6 space-y-4">
              {a.serve.map((item, i) => (
                <div key={item.title} className="flex gap-4">
                  <span className="text-2xl font-extrabold text-gold-500">0{i + 1}</span>
                  <div>
                    <h3 className="font-extrabold text-brand-900">{item.title}</h3>
                    <p className="text-muted">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="h2">{a.valuesTitle}</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {a.values.map((item) => (
                <div key={item.title} className="card">
                  <h3 className="font-extrabold text-brand-900">{item.title}</h3>
                  <p className="mt-1 text-muted">{item.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-brand-100 bg-white p-6">
              <h3 className="text-lg font-extrabold text-brand-900">{a.dreamTitle}</h3>
              <p className="mt-1 text-muted">{a.dream}</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand t={t} />
    </>
  );
}
