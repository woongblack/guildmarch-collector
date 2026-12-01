import { isLang, langs } from "@/lib/i18n";
import { rss } from "@/lib/feed";

// /ko/rss.xml, /en/rss.xml, /zh-tw/rss.xml: written once at build time (lib/feed.ts)
export const dynamic = "force-static";

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export async function GET(_: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) return new Response("Not found", { status: 404 });
  return new Response(rss(lang), { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
