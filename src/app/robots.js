import { PREVIEW, SITE_URL } from "@/lib/deploy.mjs";

export default function robots() {
  if (PREVIEW) return { rules: [{ userAgent: "*", disallow: "/" }] };      // the client preview is never indexed
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api"] }], sitemap: `${SITE_URL}/sitemap.xml` };
}
