"use client";
import { useState } from "react";
import { cover, emiReadiness, goal, inr, sip } from "@/lib/calc.mjs";
import RiskQuiz from "./RiskQuiz";

const TABS = ["sip", "goal", "home", "cover", "risk"];

// Typical starting points per goal for the goal planner (cost today in ₹, years away). Edited freely.
const GOAL_START = { emergency: [300000, 2], education: [2500000, 12], marriage: [2000000, 18], retirement: [30000000, 25], home: [1500000, 5], wealth: [5000000, 15] };

function Slider({ label, value, onChange, min, max, step, format, suffix }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline justify-between gap-3">
        <span className="text-sm font-bold text-brand-900">{label}</span>
        <span className="flex items-center gap-1 rounded-lg bg-brand-50 px-2 py-0.5">
          <input
            type="number"
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={(e) => onChange(Math.min(max, Math.max(min, Number(e.target.value) || 0)))}
            className="w-28 bg-transparent text-right text-sm font-bold text-brand-800 outline-none"
            aria-label={label}
          />
          {suffix ? <span className="text-sm text-muted">{suffix}</span> : null}
        </span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full" aria-hidden="true" tabIndex={-1} />
      {format ? <span className="text-xs text-muted">{format(value)}</span> : null}
    </label>
  );
}

// The growth rates offered (client, 30 Nov 2026): 8, 10 and 12% a year, chosen with one tap.
const RATES = [8, 10, 12];

function RateChoice({ label, value, onChange }) {
  return (
    <div>
      <p className="mb-1.5 text-sm font-bold text-brand-900">{label}</p>
      <div className="flex gap-2" role="radiogroup" aria-label={label}>
        {RATES.map((r) => (
          <button key={r} type="button" role="radio" aria-checked={value === r} onClick={() => onChange(r)} className={`flex-1 rounded-xl border py-2.5 text-lg font-extrabold transition ${value === r ? "border-brand-800 bg-brand-800 text-white" : "border-brand-100 bg-white text-brand-800 hover:bg-brand-50"}`}>
            {r}%
          </button>
        ))}
      </div>
    </div>
  );
}

function Result({ items }) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {items.map(({ label, value, strong }) => (
        <div key={label} className={`rounded-xl p-4 ${strong ? "bg-brand-800 text-white" : "bg-brand-50 text-brand-900"}`}>
          <p className={`text-sm ${strong ? "text-brand-100" : "text-muted"}`}>{label}</p>
          <p className="text-2xl font-extrabold">{value}</p>
        </div>
      ))}
    </div>
  );
}

export default function Calculators({ t, lang, initialTab = "sip", initialGoal = "education" }) {
  const c = t.calc;
  const u = t.units;
  const money = (v) => inr(v, { short: true, lakh: u.lakh, crore: u.crore });
  const [tab, setTab] = useState(TABS.includes(initialTab) ? initialTab : "sip");

  // SIP
  const [monthly, setMonthly] = useState(5000);
  const [sipYears, setSipYears] = useState(15);
  const [rate, setRate] = useState(10);
  // Goal
  const [goalKind, setGoalKind] = useState(GOAL_START[initialGoal] ? initialGoal : "education");
  const [costToday, setCostToday] = useState(GOAL_START[initialGoal]?.[0] ?? 2500000);
  const [goalYears, setGoalYears] = useState(GOAL_START[initialGoal]?.[1] ?? 12);
  const [inflation, setInflation] = useState(6);
  const [saved, setSaved] = useState(0);
  // Home
  const [income, setIncome] = useState(60000);
  const [existing, setExisting] = useState(0);
  const [share, setShare] = useState(35);
  const [loanRate, setLoanRate] = useState(8.5);
  const [loanYears, setLoanYears] = useState(20);
  // Cover
  const [expenses, setExpenses] = useState(400000);
  const [supportYears, setSupportYears] = useState(15);
  const [loans, setLoans] = useState(0);
  const [savings, setSavings] = useState(0);
  const [held, setHeld] = useState(0);

  const pickGoal = (key) => {
    setGoalKind(key);
    setCostToday(GOAL_START[key][0]);
    setGoalYears(GOAL_START[key][1]);
  };

  const rateSlider = <RateChoice label={c.assumed} value={rate} onChange={setRate} />;
  const yrs = u.years;

  let body = null;
  if (tab === "sip") {
    const r = sip(monthly, sipYears, rate);
    body = (
      <>
        <div className="grid gap-5 md:grid-cols-3">
          <Slider label={c.sip.monthly} value={monthly} onChange={setMonthly} min={100} max={200000} step={100} format={(v) => inr(v)} />
          <Slider label={c.sip.years} value={sipYears} onChange={setSipYears} min={1} max={40} step={1} suffix={yrs} />
          {rateSlider}
        </div>
        <Result items={[{ label: c.sip.invested, value: money(r.invested) }, { label: c.sip.gain, value: money(r.gain) }, { label: c.sip.value, value: money(r.value), strong: true }]} />
        <div className="rounded-xl border border-brand-100 p-4">
          <p className="mb-2 text-sm font-bold text-brand-900">{c.sip.compare}</p>
          <div className="grid grid-cols-3 gap-2 text-center">
            {RATES.map((pct) => (
              <button key={pct} type="button" onClick={() => setRate(pct)} className={`rounded-lg p-2 ${pct === rate ? "bg-brand-50 ring-2 ring-brand-700" : "bg-paper"}`}>
                <span className="block text-sm text-muted">{pct}%</span>
                <span className="block text-lg font-extrabold text-brand-900">{money(sip(monthly, sipYears, pct).value)}</span>
              </button>
            ))}
          </div>
        </div>
      </>
    );
  } else if (tab === "goal") {
    const g = goal({ costToday, years: goalYears, inflationPct: inflation, returnPct: rate, saved });
    body = (
      <>
        <div>
          <p className="label">{c.goal.kind}</p>
          <div className="flex flex-wrap gap-2">
            {t.goals.list.map((item) => (
              <button key={item.key} type="button" onClick={() => pickGoal(item.key)} className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${goalKind === item.key ? "border-brand-700 bg-brand-700 text-white" : "border-brand-100 bg-white text-brand-800 hover:bg-brand-50"}`}>
                {item.title}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          <Slider label={c.goal.costToday} value={costToday} onChange={setCostToday} min={50000} max={50000000} step={50000} format={money} />
          <Slider label={c.goal.years} value={goalYears} onChange={setGoalYears} min={1} max={40} step={1} suffix={yrs} />
          <Slider label={c.goal.inflation} value={inflation} onChange={setInflation} min={3} max={12} step={0.5} suffix="%" />
          <Slider label={c.goal.saved} value={saved} onChange={setSaved} min={0} max={20000000} step={10000} format={money} />
          {rateSlider}
        </div>
        <Result items={[{ label: c.goal.futureCost, value: money(g.futureCost) }, { label: c.sip.value, value: money(g.savedLater) }, { label: c.goal.monthly, value: g.monthly > 0 ? inr(g.monthly) : "₹0", strong: true }]} />
        {g.monthly === 0 ? <p className="font-semibold text-brand-700">{c.goal.done}</p> : null}
      </>
    );
  } else if (tab === "home") {
    const h = emiReadiness({ income, existingEmi: existing, sharePct: share, ratePct: loanRate, years: loanYears });
    body = (
      <>
        <div className="grid gap-5 md:grid-cols-2">
          <Slider label={c.home.income} value={income} onChange={setIncome} min={10000} max={1000000} step={1000} format={(v) => inr(v)} />
          <Slider label={c.home.existing} value={existing} onChange={setExisting} min={0} max={500000} step={500} format={(v) => inr(v)} />
          <Slider label={c.home.share} value={share} onChange={setShare} min={20} max={50} step={1} suffix="%" />
          <Slider label={c.home.rate} value={loanRate} onChange={setLoanRate} min={6} max={14} step={0.05} suffix="%" />
          <Slider label={c.home.years} value={loanYears} onChange={setLoanYears} min={5} max={30} step={1} suffix={yrs} />
        </div>
        <p className="text-sm text-muted">{c.home.shareNote}</p>
        {h.emi > 0 ? (
          <Result items={[{ label: c.home.emi, value: inr(h.emi) }, { label: c.home.interest, value: money(h.interest) }, { label: c.home.loan, value: money(h.loan), strong: true }]} />
        ) : (
          <p className="rounded-xl bg-gold-100 p-4 font-semibold text-gold-700">{c.home.none}</p>
        )}
      </>
    );
  } else if (tab === "cover") {
    const k = cover({ yearlyExpenses: expenses, years: supportYears, loans, savings, existing: held });
    body = (
      <>
        <div className="grid gap-5 md:grid-cols-2">
          <Slider label={c.cover.expenses} value={expenses} onChange={setExpenses} min={50000} max={5000000} step={10000} format={money} />
          <Slider label={c.cover.years} value={supportYears} onChange={setSupportYears} min={1} max={40} step={1} suffix={yrs} />
          <Slider label={c.cover.loans} value={loans} onChange={setLoans} min={0} max={50000000} step={50000} format={money} />
          <Slider label={c.cover.savings} value={savings} onChange={setSavings} min={0} max={50000000} step={50000} format={money} />
          <Slider label={c.cover.existing} value={held} onChange={setHeld} min={0} max={100000000} step={100000} format={money} />
        </div>
        <Result items={[{ label: c.cover.need, value: money(k.need) }, { label: c.cover.existing, value: money(held) }, { label: c.cover.gap, value: money(k.gap), strong: true }]} />
        <p className="text-sm text-muted">{c.cover.note}</p>
      </>
    );
  }

  return (
    <div className="card space-y-6 p-5 sm:p-8">
      <div className="-mx-1 flex gap-2 overflow-x-auto pb-1" role="tablist">
        {TABS.map((key) => (
          <button key={key} type="button" role="tab" aria-selected={tab === key} onClick={() => setTab(key)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold transition ${tab === key ? "bg-brand-800 text-white" : "bg-brand-50 text-brand-800 hover:bg-brand-100"}`}>
            {t.goals.tabs[key]}
          </button>
        ))}
      </div>
      {tab === "risk" ? (
        <RiskQuiz t={t} lang={lang} />
      ) : (
        <>
          <h3 className="text-xl font-extrabold text-brand-900">{c[tab].title}</h3>
          {body}
          {tab === "sip" || tab === "goal" ? <p className="text-xs leading-relaxed text-muted">{c.assumedNote}</p> : null}
        </>
      )}
    </div>
  );
}
