# Profitway website

Rebuild of profitway's site (now on GoDaddy Airo at godigital365.website) as our own Next.js 16 app, in Hindi and English.

- `dev.bat` — local preview on http://localhost:3010 (enquiries and admin users kept in `./data`, never in git)
- `npm test` — calculators, Hindi/English key check, wording rules
- Pages: `/en|hi` home, `/about` (founder story), `/services`, `/goals` (SIP, goal, home loan, life cover, risk check),
  `/documents` (credentials + directors), `/contact` (check-up form), `/privacy`
- Old addresses (/about, /services, /financial-goals, /contact, /documents) redirect to the visitor's language
- Staff: `/admin` — website enquiries with status, notes and CSV. Users are added on the server with
  `node scripts/admin.mjs add <username> "<Name>"` (hidden password prompt)
- Facts and registration numbers: `src/lib/site.mjs`. Text: `src/content/en.js`, `src/content/hi.js` (same keys)
- Photos: `public/images/<name>.jpg|png|webp` — see docs/OPEN_ITEMS.md for the names

Open items and what changed from the old site: docs/OPEN_ITEMS.md, docs/COMPLIANCE.md.

## Client preview on Vercel (development only)

Import github.com/Nemnidhi/Profitway at vercel.com/new (framework Next.js, no settings needed); every push to main
redeploys. On Vercel (`VERCEL` is set) the site says noindex to search engines and keeps enquiries in /tmp, which Vercel
wipes, so a form sent there is only a test. The real site runs on a server with `DATA_DIR` on disk and `SITE_URL` set.
