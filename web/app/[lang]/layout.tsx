import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { isLang, langs, locales, t } from "@/lib/i18n";
import { fontVariables } from "@/lib/fonts";
import { metaDescription, SITE_URL, siteJsonLd } from "@/lib/site";
import "../globals.css";

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const d = t(lang);
  return { metadataBase: new URL(SITE_URL), title: d.siteName, description: metaDescription(d.meta.home) };
}

// Cloudflare Web Analytics: visits without cookies. The token is public (it ships in every page).
const BEACON = JSON.stringify({ token: "2a9856edac6e4ea18ca59d08566631f9" });

export default async function LangLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    // The sky colour on html, so the moment before the stylesheet arrives is dark rather than white
    <html lang={locales[lang].html} className={fontVariables} style={{ backgroundColor: "#101a2e" }}>
      <head>
        {/* The language's full-text feed of answers and reports (lib/feed.ts) */}
        <link rel="alternate" type="application/rss+xml" title={`${t(lang).siteName} RSS`} href={`/${lang}/rss.xml`} />
      </head>
      <body>
        {children}
        <JsonLd data={siteJsonLd(lang)} />
        <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon={BEACON} />
      </body>
    </html>
  );
}
