import en from "@/content/en";
import hi from "@/content/hi";
import { isLang } from "./site.mjs";

const DICTS = { en, hi };

export function getDict(lang) {
  return DICTS[isLang(lang) ? lang : "en"];
}

/** "/en" + "/about" -> "/en/about". */
export const href = (lang, path = "") => `/${lang}${path}`;

export const NAV = [
  { key: "home", path: "" },
  { key: "about", path: "/about" },
  { key: "services", path: "/services" },
  { key: "goals", path: "/goals" },
  { key: "documents", path: "/documents" },
  { key: "contact", path: "/contact" },
];
