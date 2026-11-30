import { LANGS } from "@/lib/site.mjs";
import { SITE_URL } from "@/lib/deploy.mjs";

const PAGES = ["", "/about", "/services", "/goals", "/documents", "/contact", "/privacy"];

export default function sitemap() {
  const base = SITE_URL;
  return PAGES.flatMap((page) =>
    LANGS.map((lang) => ({ url: `${base}/${lang}${page}`, alternates: { languages: Object.fromEntries(LANGS.map((l) => [l === "hi" ? "hi-IN" : "en-IN", `${base}/${l}${page}`])) } })),
  );
}
