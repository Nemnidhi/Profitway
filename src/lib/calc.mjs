// The website calculators. Plain functions (no React), so tests/calc.test.mjs checks them.
// Every rate is the visitor's own assumption, shown next to the result; nothing here names a scheme
// or promises a return.

const monthlyRate = (annualPct) => Math.pow(1 + Number(annualPct) / 100, 1 / 12) - 1;

/** Value of a monthly SIP after `years`, paid at the start of each month. */
export function sip(monthly, years, annualPct) {
  const n = Math.round(Number(years) * 12);
  const p = Math.max(0, Number(monthly) || 0);
  const r = monthlyRate(annualPct);
  const value = r === 0 ? p * n : p * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
  const invested = p * n;
  return { invested, value, gain: value - invested };
}

/** Monthly SIP that reaches `target` in `years` at `annualPct`. */
export function sipFor(target, years, annualPct) {
  const n = Math.round(Number(years) * 12);
  if (!(target > 0) || n <= 0) return 0;
  const r = monthlyRate(annualPct);
  return r === 0 ? target / n : target / (((Math.pow(1 + r, n) - 1) / r) * (1 + r));
}

/** A goal: today's cost grown by inflation, less what is already saved (grown at the same rate). */
export function goal({ costToday, years, inflationPct, returnPct, saved = 0 }) {
  const y = Math.max(0, Number(years) || 0);
  const futureCost = (Number(costToday) || 0) * Math.pow(1 + Number(inflationPct) / 100, y);
  const savedLater = (Number(saved) || 0) * Math.pow(1 + Number(returnPct) / 100, y);
  const gap = Math.max(0, futureCost - savedLater);
  return { futureCost, savedLater, gap, monthly: sipFor(gap, y, returnPct) };
}

/** EMI for a loan. */
export function emi(principal, annualPct, years) {
  const n = Math.round(Number(years) * 12);
  const i = Number(annualPct) / 1200;
  if (!(principal > 0) || n <= 0) return 0;
  return i === 0 ? principal / n : (principal * i * Math.pow(1 + i, n)) / (Math.pow(1 + i, n) - 1);
}

/** How much home loan an EMI of `share`% of income (less existing EMIs) can carry. */
export function emiReadiness({ income, existingEmi = 0, sharePct = 35, ratePct, years }) {
  const room = Math.max(0, (Number(income) || 0) * (Number(sharePct) / 100) - (Number(existingEmi) || 0));
  const n = Math.round(Number(years) * 12);
  const i = Number(ratePct) / 1200;
  const loan = room <= 0 || n <= 0 ? 0 : i === 0 ? room * n : (room * (1 - Math.pow(1 + i, -n))) / i;
  return { emi: room, loan, totalPaid: room * n, interest: Math.max(0, room * n - loan) };
}

/** A first estimate of life cover: years of household expenses plus loans, less savings and cover held. */
export function cover({ yearlyExpenses, years, loans = 0, savings = 0, existing = 0 }) {
  const need = (Number(yearlyExpenses) || 0) * (Number(years) || 0) + (Number(loans) || 0);
  return { need, gap: Math.max(0, need - (Number(savings) || 0) - (Number(existing) || 0)) };
}

/** Risk-comfort check: answers 1-3 each; the band only suggests fund categories, never schemes. */
export function riskBand(answers) {
  const list = (answers || []).map(Number).filter((v) => v >= 1 && v <= 3);
  const score = list.reduce((a, b) => a + b, 0);
  const max = list.length * 3;
  const share = max ? (score - list.length) / (max - list.length || 1) : 0;
  return { score, band: share < 0.34 ? "conservative" : share < 0.7 ? "moderate" : "aggressive" };
}

/** ₹ in the Indian style. short: "₹12.4 lakh" / "₹1.25 crore" with the unit words passed in. */
export function inr(value, { short = false, lakh = "lakh", crore = "crore" } = {}) {
  const v = Math.round(Number(value) || 0);
  if (short && Math.abs(v) >= 1e7) return `₹${(v / 1e7).toFixed(2).replace(/\.?0+$/, "")} ${crore}`;
  if (short && Math.abs(v) >= 1e5) return `₹${(v / 1e5).toFixed(1).replace(/\.0$/, "")} ${lakh}`;
  return `₹${v.toLocaleString("en-IN")}`;
}
