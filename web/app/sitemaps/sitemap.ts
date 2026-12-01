import type { MetadataRoute } from "next";
import { sitemapEntries } from "@/lib/sitemap";
import { langs } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

// The same pages as /sitemap.xml, in parts: guild pages per language, and everything else. Each part
// is submitted to Search Console on its own, so the indexing report shows how much of each is
// indexed (guild pages are most of the site and most of what isn't indexed). A page in two
// submitted sitemaps is fine; the full list stays as it is for robots.txt, IndexNow and site-watch.
// Served at /sitemaps/sitemap/<id>.xml.
export const dynamic = "force-static";

const guild = (lang: string) => `${SITE_URL}/${lang}/guild/`;

export async function generateSitemaps() {
  return [{ id: "pages" }, ...langs.map((lang) => ({ id: `guilds-${lang}` }))];
}

export default async function sitemap({ id }: { id: Promise<string> | string }): Promise<MetadataRoute.Sitemap> {
  const part = await id;
  const all = sitemapEntries();
  if (part === "pages") return all.filter((e) => !langs.some((lang) => e.url.startsWith(guild(lang))));
  return all.filter((e) => e.url.startsWith(guild(part.replace(/^guilds-/, ""))));
}
