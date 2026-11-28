// Hindi and English must have the same keys, the same list lengths, and nothing left empty; and the
// client-facing text must not use titles a mutual fund distributor may not use, or promise returns.
import { test } from "node:test";
import assert from "node:assert/strict";
import en from "../src/content/en.js";
import hi from "../src/content/hi.js";

function shape(value, path, out) {
  if (Array.isArray(value)) {
    out.push(`${path}[${value.length}]`);
    value.forEach((v, i) => shape(v, `${path}[${i}]`, out));
  } else if (value && typeof value === "object") {
    for (const key of Object.keys(value).sort()) shape(value[key], `${path}.${key}`, out);
  } else {
    out.push(path);
    if (typeof value === "string") assert.ok(value.trim(), `empty text at ${path}`);
  }
  return out;
}

const texts = (value, out = []) => {
  if (typeof value === "string") out.push(value);
  else if (value && typeof value === "object") Object.values(value).forEach((v) => texts(v, out));
  return out;
};

test("Hindi and English have the same keys and list sizes", () => {
  assert.deepEqual(shape(hi, "", []), shape(en, "", []));
});

test("no adviser titles, no guaranteed or expected returns", () => {
  const banned = [/\badvis[eo]rs?\b/i, /\bwealth manager/i, /\bguarantee/i, /\bassured return/i, /\bexpected return/i, /sahi hai/i, /सलाहकार/];
  // The legal name of the SEBI rules in the disclaimer is the one allowed use.
  for (const line of [...texts(en), ...texts(hi)].map((t) => t.replace("SEBI (Investment Advisers) Regulations", "SEBI rules"))) {
    for (const rule of banned) assert.ok(!rule.test(line), `"${line.slice(0, 80)}" matches ${rule}`);
  }
});
