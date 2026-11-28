# Wording rules for the site

Profitway is an AMFI-registered Mutual Fund Distributor (ARN-370848) that also sells insurance and real estate.
The site follows the same rules as our proposal (Proposal_Profitway_Investment, section 11). `npm test` checks the
Hindi and English text for the banned words below.

Always
- "AMFI-registered Mutual Fund Distributor" with the ARN in the footer and on Documents; EUIN, IRDAI capacity and
  RERA number once known (src/lib/site.mjs; a blank value is not shown).
- The standard MF, insurance and real-estate lines, and that Profitway is paid commission on regular plans and by
  insurers / developers.
- Calculators: the growth rate is the visitor's own assumption, shown next to the result, with the market-risk line.
- Goal and risk results name fund categories only, and say a full risk profile is recorded before investing.
- Enquiry form: contact consent is a separate unticked box; WhatsApp updates are a second, optional box (DPDP).

Never
- "Adviser" / "advisor" / "wealth manager" titles, or "consultant" as a staff title.
- Promised, "guaranteed", "assured" or "expected" returns; named schemes with projected returns.
- Testimonials with rupee outcomes or returns (the old site's eight "illustrative" stories were removed).
- Index return charts used to suggest what an investor will earn (the old Sensex 12% CAGR chart was removed).
- Comparisons that present a projected SIP corpus against a home loan as a fact (removed).
- "Mutual Funds Sahi Hai" (AMFI's campaign line) or claims like "SEBI & IRDAI compliant guidance".
- "No commission-driven advice" while earning commission; the site says plainly how Profitway is paid.
