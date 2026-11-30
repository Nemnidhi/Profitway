import { notFound } from "next/navigation";
import "../globals.css";
import { mukta } from "@/lib/fonts";
import { getDict, NAV } from "@/lib/i18n";
import { isLang, LANGS, SITE } from "@/lib/site.mjs";
import { photo } from "@/lib/photos";
import { SITE_URL } from "@/lib/deploy.mjs";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import WhatsAppButton from "@/components/site/WhatsAppButton";

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getDict(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t.meta.title, template: `%s · Profitway` },
    description: t.meta.description,
    alternates: { languages: { "en-IN": "/en", "hi-IN": "/hi" } },
    openGraph: { title: t.meta.title, description: t.meta.description, type: "website", locale: t.htmlLang.replace("-", "_") },
  };
}

export default async function SiteLayout({ children, params }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = getDict(lang);
  return (
    <html lang={t.htmlLang} className={`${mukta.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
          {lang === "hi" ? "मुख्य सामग्री पर जाएँ" : "Skip to content"}
        </a>
        <Header lang={lang} nav={t.nav} items={NAV} phone={SITE.phone} phoneDisplay={SITE.phoneDisplay} mark={photo("logo-mark")} tagline={t.home.tagline} legalName={SITE.legalName} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer t={t} logo={photo("logo")} />
        <WhatsAppButton label={t.common.whatsapp} text={t.common.whatsappText} />
      </body>
    </html>
  );
}
