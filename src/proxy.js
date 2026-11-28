import { NextResponse } from "next/server";

// "/" and the old site's page addresses (/about, /services ...) go to the same page in the visitor's
// language: the one they last picked (pw_lang cookie), else Hindi when their browser's first language
// is Hindi, else English.
const OLD = { "/": "", "/about": "/about", "/services": "/services", "/financial-goals": "/goals", "/contact": "/contact", "/documents": "/documents" };

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const target = OLD[pathname.replace(/\/$/, "") || "/"];
  if (target === undefined) return NextResponse.next();
  const saved = request.cookies.get("pw_lang")?.value;
  const first = (request.headers.get("accept-language") || "").split(",")[0].trim().toLowerCase();
  const lang = saved === "hi" || saved === "en" ? saved : first.startsWith("hi") ? "hi" : "en";
  const url = request.nextUrl.clone();
  url.pathname = `/${lang}${target}`;
  return NextResponse.redirect(url, pathname === "/" ? 307 : 308);
}

export const config = { matcher: ["/", "/about", "/services", "/financial-goals", "/contact", "/documents"] };
