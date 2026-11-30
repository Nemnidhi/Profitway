const isProduction = process.env.NODE_ENV === "production";

// Everything the site loads is its own (fonts are self-hosted by next/font, photos come from
// /images, the enquiry form posts to /api/leads); the Google Maps, WhatsApp and social links are
// plain links, not embeds. Next.js puts small inline scripts / styles on each page, hence
// 'unsafe-inline'; the dev server also needs 'unsafe-eval'.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isProduction ? "" : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Tailwind 4 through its Turbopack loader, on the global stylesheet only: on "*.css" it would also
  // take the home page's CSS module and turn it into plain CSS (its class names come out undefined).
  turbopack: {
    rules: {
      "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    deviceSizes: [360, 414, 640, 768, 1024, 1280, 1536],
    imageSizes: [64, 96, 128, 160, 192, 256, 320, 384],
    qualities: [75, 90],
    localPatterns: [{ pathname: "/images/**" }],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          // HTTPS only from the first visit on (one year). Only sent by the production build; it has
          // no effect over plain http. Not includeSubDomains: other company subdomains are not ours.
          ...(isProduction ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }] : []),
        ],
      },
      // the client preview on Vercel (PREVIEW in src/lib/deploy.mjs): kept out of search engines
      ...(process.env.VERCEL || process.env.SITE_PREVIEW === "1" ? [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }] : []),
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }, { key: "Cache-Control", value: "no-store" }] },
    ];
  },
};

export default nextConfig;
