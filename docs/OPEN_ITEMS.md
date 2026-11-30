# Profitway website: what we still need, and decisions to confirm

Status 28 Nov 2026: the rebuild runs locally (`dev.bat`, http://localhost:3010). It is not deployed, and the
live site (godigital365.website, built on GoDaddy Airo) is untouched.

## Client's WhatsApp corrections (27 Nov)

| # | Asked | Done in the rebuild |
|---|---|---|
| 1 | Whole site in Hindi and English | Every page exists at /hi/... and /en/...; switch in the header; first visit picks Hindi if the browser's first language is Hindi; the choice is remembered. |
| 2 | Hours Mon–Fri 10–7, Sat–Sun 11–5 | Contact page and footer, plus an "Open now / Closed now" badge (Indian time). The old site said Mon–Sat 9–7. |
| 3 | Founder story from Documents into About | The 7-chapter "Raakh se Roshni Tak" story is now the main part of About, with the lessons, gratitude, promise and next dream. |
| 4 | New photo in "Jinke haath mein aapka bharosa hai" | Section is on Documents; done 30 Nov: `public/images/biikash.webp` (the client's 27 Nov photo, cropped 4:5). |
| 5 | About cover image (collage) | done 30 Nov: `public/images/about-cover.webp`, shown whole (3:2) on About and the home page story block. |

## Files to drop into public/images

Any of .webp / .jpg / .png, by these names. Missing ones show a neat placeholder, nothing breaks.

- done 30 Nov from their old site: `puja`, `logo` / `logo-mark` (cut from their logo, background made transparent), `story-*` (the 7 chapter pictures)
- `doc-iso`, `doc-mca`, `doc-trademark`, `doc-pledge` — certificate scans

## Facts to confirm (src/lib/site.mjs)

- **EUIN** of the person who handles MF transactions (AMFI: every transaction carries it).
- **IRDAI capacity**: POSP, agent of which insurer, or corporate agent, with licence number. Insurance pages are
  written as product information until this is known.
- **MP RERA agent registration number** (must appear on every property ad and deal).
- **Email**: the old site shows two (hello@profitway.in in the footer, profitwayinvestments@gmail.com on Contact).
  We use the Gmail one; confirm, and whether profitway.in is theirs.
- **Phone**: the old site also has a placeholder `tel:+919999999999` link; we use +91 76939 10519 everywhere.
- **CIN**: the old footer shows a placeholder `U65999XX2026PTC000000`; Documents shows U70200MP2026PTC084136.
  We use the second; confirm.
- **Office address**: exact shop / floor at Gravity Mall.
- **Shop dates**: About said 2007–2025, Documents said 2007–2024 (fire and house sale in 2024). We use 2024.
- Social links: confirm YouTube @profitway and X @profitway_in are theirs; the Instagram link is a single reel,
  better the profile URL.

## Changed from the old site on compliance grounds (please confirm with their CA / lawyer)

See docs/COMPLIANCE.md. In short: the eight "illustrative" testimonials with rupee outcomes are removed, as are
the Sensex 12% CAGR chart, the "SIP ₹2.5 Cr vs home loan" comparison, "which mutual funds suit you best",
"No commission-driven advice", "SEBI & IRDAI compliant guidance" and "Mutual Funds Sahi Hai" (AMFI's campaign line).

## Raise with the client

- The legal name contains "Advisory", and the old site calls staff "advisor". A mutual fund distributor that is
  not a SEBI-registered investment adviser should not present itself as an adviser; the site now avoids the word.
  The company name is their call with their CA.
- ISO 27001 certificate from "Anglia Compliance Group": worth checking the body is accredited before showcasing it.
- The founder story mentions depression and a heart condition. It is their own story and they asked for it;
  just confirm they are comfortable with it on a public page.

## Next (from our proposal)

- Enquiries already land in /admin/enquiries (status, notes, CSV). When Phase 1 (the client system) is built,
  they flow straight into its lead pipeline.
- The calculators are the Phase 3 "website calculators as lead magnets"; Phase 2's Financial Health Score can be
  added as one more.
- Deploy: their own server or ours, domain, and moving off godigital365.website — owner's decision.

## Client's WhatsApp, 30 Nov

- Other photos missing: Puja ji and the 7 chapter pictures from their old site added.
- Story sequence: back to their own numbering (the chapter pictures say Fire = chapter 3); the old site's text had it 5th.
  Years: confirmed by the client the same day (see below).
- Logo: emblem in the header, full logo in the footer.
- Tagline "Right Advice, Strong Future." (Hindi: सही सलाह, मज़बूत भविष्य।) in the header, home page and footer - an MFD saying
  "advice": their call with their CA.

## Client's WhatsApp, 30 Nov (second round)

- Years from the client: fire February 2020 (a month before Corona), accident about 2023, father early 2025, house sold mid 2025,
  shop closed end 2025, Indore 15 January 2026. Shop 2007 - 2025. The order already matched these dates; years and texts updated.
- "Eh 5 number series mein jayega, baki thik hai": not clear which picture he meant (the one above it in the chat is the
  Om Auto Parts chapter 2 picture). With his dates the order is roots, shop, fire, accident, father, house, Indore. Ask.
- Language switch: now EN | हिंदी right beside the logo on every screen (was inside the phone menu), and a full page load.
  It worked in our tests before and after; if it still fails for him, ask which phone / browser (WhatsApp's own browser?).
- Full company name "Profitway Investment Health & Wealth Advisory Pvt. Ltd." in a strip above the header and under the
  footer logo (it was only in the footer's small print).
- Our story removed from the home page (only on the Our story page now).
- Home: illustrated goal cards (higher education, marriage, retirement, health, life, home, emergency fund, shop cover),
  cartoon pictures drawn in SVG (src/components/site/GoalArt.jsx). They are marked "Example": we do not write made-up client
  testimonials. Real ones need the client's words and the person's written permission; a picture dropped in as
  public/images/goal-<key>.webp replaces the drawing.
- SIP and goal calculators: growth rate is 8 / 10 / 12% (buttons), and the SIP shows the value at all three.
