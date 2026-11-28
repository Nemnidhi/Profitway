"use client";
import { useState } from "react";
import Link from "next/link";
import { riskBand } from "@/lib/calc.mjs";

export default function RiskQuiz({ t, lang }) {
  const q = t.quiz;
  const [answers, setAnswers] = useState([]);
  const step = answers.length;
  const done = step >= q.questions.length;
  const result = done ? riskBand(answers) : null;

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-xl font-extrabold text-brand-900">{q.title}</h3>
        <p className="text-muted">{q.lead}</p>
      </div>
      {!done ? (
        <div className="space-y-4">
          <div className="h-2 overflow-hidden rounded-full bg-brand-50" aria-hidden="true">
            <div className="h-full rounded-full bg-gold-400 transition-all" style={{ width: `${(step / q.questions.length) * 100}%` }} />
          </div>
          <p className="text-sm font-bold text-gold-700">
            {step + 1} {q.of} {q.questions.length}
          </p>
          <p className="text-lg font-bold text-brand-900">{q.questions[step].q}</p>
          <div className="grid gap-2">
            {q.questions[step].a.map((label, index) => (
              <button key={label} type="button" onClick={() => setAnswers([...answers, index + 1])} className="rounded-xl border border-brand-100 bg-white px-4 py-3 text-left font-semibold text-ink transition hover:border-brand-600 hover:bg-brand-50">
                {label}
              </button>
            ))}
          </div>
          {step > 0 ? (
            <button type="button" onClick={() => setAnswers(answers.slice(0, -1))} className="text-sm font-bold text-brand-700">
              ← {q.back}
            </button>
          ) : null}
        </div>
      ) : (
        <div className="space-y-4" role="status">
          <div className="rounded-2xl bg-brand-800 p-6 text-white">
            <p className="text-3xl font-extrabold text-gold-400">{q.bands[result.band].title}</p>
            <p className="mt-2 text-brand-50">{q.bands[result.band].text}</p>
          </div>
          <p className="text-sm text-muted">{q.note}</p>
          <div className="flex flex-wrap gap-3">
            <Link href={`/${lang}/contact?from=risk-${result.band}`} className="btn-primary">
              {q.cta}
            </Link>
            <button type="button" onClick={() => setAnswers([])} className="btn-ghost">
              {q.again}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
