import { test } from "node:test";
import assert from "node:assert/strict";
import { cover, emi, emiReadiness, goal, inr, riskBand, sip, sipFor } from "../src/lib/calc.mjs";
import { switchPath } from "../src/lib/site.mjs";

const near = (a, b, tol = 1) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);

test("sip: ₹10,000 a month for 10 years at 12% a year", () => {
  const r = sip(10000, 10, 12);
  assert.equal(r.invested, 1200000);
  // monthly rate (1.12)^(1/12)-1, paid at the start of each month
  near(r.value, 2241000, 2000);
  near(r.gain, r.value - r.invested, 0);
});

test("sip at 0% is just the money put in", () => {
  assert.equal(sip(500, 2, 0).value, 12000);
});

test("sipFor is the inverse of sip", () => {
  const monthly = sipFor(2500000, 12, 10);
  near(sip(monthly, 12, 10).value, 2500000, 1);
  assert.equal(sipFor(0, 10, 10), 0);
});

test("goal: cost grows with inflation, savings reduce the gap", () => {
  const g = goal({ costToday: 1000000, years: 10, inflationPct: 6, returnPct: 10, saved: 0 });
  near(g.futureCost, 1790848, 1);
  const withSaved = goal({ costToday: 1000000, years: 10, inflationPct: 6, returnPct: 10, saved: 700000 });
  assert.equal(withSaved.gap, 0); // 7 lakh at 10% is 18.2 lakh, more than the 17.9 lakh needed
  assert.equal(withSaved.monthly, 0);
});

test("emi: ₹20 lakh at 8.5% for 20 years", () => {
  near(emi(2000000, 8.5, 20), 17356, 1);
});

test("emiReadiness: the loan an EMI can carry matches emi()", () => {
  const r = emiReadiness({ income: 60000, existingEmi: 5000, sharePct: 35, ratePct: 8.5, years: 20 });
  assert.equal(r.emi, 16000);
  near(emi(r.loan, 8.5, 20), 16000, 1);
  assert.equal(emiReadiness({ income: 20000, existingEmi: 9000, ratePct: 9, years: 15 }).loan, 0);
});

test("cover: expenses x years + loans - savings - cover held", () => {
  assert.deepEqual(cover({ yearlyExpenses: 400000, years: 15, loans: 1500000, savings: 500000, existing: 2500000 }), { need: 7500000, gap: 4500000 });
});

test("riskBand", () => {
  assert.equal(riskBand([1, 1, 1, 1, 1, 1]).band, "conservative");
  assert.equal(riskBand([2, 2, 2, 2, 2, 2]).band, "moderate");
  assert.equal(riskBand([3, 3, 3, 3, 3, 2]).band, "aggressive");
});

test("inr formats in the Indian style", () => {
  assert.equal(inr(1234567), "₹12,34,567");
  assert.equal(inr(1234567, { short: true }), "₹12.3 lakh");
  assert.equal(inr(12500000, { short: true, crore: "करोड़" }), "₹1.25 करोड़");
});

test("switchPath keeps the page when the language changes", () => {
  assert.equal(switchPath("/en/about", "hi"), "/hi/about");
  assert.equal(switchPath("/hi", "en"), "/en");
  assert.equal(switchPath("/", "hi"), "/hi");
});
