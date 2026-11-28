import { LANGS } from "@/lib/site.mjs";

const PAGES = ["", "/about", "/services", "/goals", "/documents", "/contact", "/privacy"];

export default function sitemap() {
  const base = process.env.SITE_URL || "http://localhost:3010";
  return PAGES.flatMap((page) =>
    LANGS.map((lang) => ({ url: `${base}/${lang}${page}`, alternates: { languages: Object.fromEntries(LANGS.map((l) => [l === "hi" ? "hi-IN" : "en-IN", `${base}/${l}${page}`])) } })),
  );
}
