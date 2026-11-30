// Where the site runs. On Vercel (the client preview while in development) the site is kept out of search engines and
// its enquiries live in /tmp, which Vercel wipes: the real site runs on a server with DATA_DIR on disk.
export const PREVIEW = Boolean(process.env.VERCEL) || process.env.SITE_PREVIEW === "1";

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const SITE_URL = process.env.SITE_URL || (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3010");
