import type { MetadataRoute } from "next";
import { sitemapEntries } from "@/lib/sitemap";

// The full list, the one robots.txt names and IndexNow and site-watch read. The same pages also
// come in parts under /sitemaps/ (app/sitemaps/sitemap.ts), for indexing counts per part.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries();
}
