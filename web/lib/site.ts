// Where the site lives and the metadata every page shares: its own canonical address, the
// language versions, and the link preview. Each page passes its own path, so no page inherits the home page's
// URL (a shared og:url made every shared link read as the home page on an earlier site).
import type { Metadata } from "next";
import { langs, locales, t, type Lang } from "./i18n.ts";

export const SITE_URL = "https://guildmarch.com";

// Languages a guild page is indexed in: Korean and English for every region (the site's two main
// readers; Korean pages of NA and EU guilds get searched too), Traditional Chinese only for Taiwan
// guilds. Chinese pages of other regions' guilds drew 45 impressions and 1 click from 488 pages in
// two weeks (site-watch, 2026-11-20 to 12-03); they stay up for readers but out of the index.
export const guildLangs = (region: string): Lang[] => langs.filter((l) => l !== "zh-tw" || region === "tw");
// hreflang map for a path: every language version plus English as the default
// x-default is English, except for the home page, whose default is the bare address: it serves the
// English home as its own page (canonical to itself), so Google reads it as the domain's home page
// and takes the site name from it
export function languageAlternates(path: string, base = "", only: readonly Lang[] = langs) {
  return {
    ...Object.fromEntries(only.map((l) => [locales[l].hreflang, `${base}/${l}${path}`])),
    "x-default": path === "/" ? `${base}/` : `${base}/en${path}`,
  };
}

// Link previews are 1200 x 630, made by scripts/make_images.py; each language has its own default
const ogImage = (url: string) => ({ url, width: 1200, height: 630 });

// Search results show about 160 characters of a description in English and about half as many
// Korean or Chinese ones (a CJK character is drawn about twice as wide). Longer descriptions get
// cut mid-sentence there, so the meta tags keep whole sentences that fit; the page and its
// structured data keep the full text. Measured in half-width units: CJK counts 2.
const WIDE = /[\u1100-\u11ff\u2e80-\u9fff\uac00-\ud7af\uf900-\ufaff\uff00-\uffef]/;
export const textWidth = (s: string) => [...s].reduce((n, c) => n + (WIDE.test(c) ? 2 : 1), 0);
export function metaDescription(text: string, max = 160): string {
  const s = text.replace(/\s+/g, " ").trim();
  if (textWidth(s) <= max) return s;
  // Sentences end at . ! ? followed by a space (so "1.5" and "WoW: Forever" stay whole), or at a full-width 。！？
  const sentences = s.match(/[\s\S]+?(?:[.!?](?=\s|$)|[。！？]|$)\s*/g) ?? [s];
  let out = "";
  for (const x of sentences) {
    if (textWidth(out + x.trimEnd()) > max) break;
    out += x;
  }
  // Whole sentences when they fill most of the space; otherwise (a short first answer like "From the
  // next week.", or one long sentence) run on into the next sentence and cut it at a word boundary
  // (anywhere, for Chinese)
  if (textWidth(out.trim()) >= max * 0.6) return out.trim();
  let cut = "";
  for (const c of s) {
    if (textWidth(cut + c) > max - 1) break;
    cut += c;
  }
  const space = cut.lastIndexOf(" ");
  return `${(space > max / 2 ? cut.slice(0, space) : cut).replace(/[\s,;:·、，.。]+$/, "")}…`;
}

// Article dates are written as a day ("2026-11-15"). Google's Article check wants a time and a time zone,
// so a bare day becomes midnight in Korea, where the dates are written; full timestamps pass through
export const isoDate = (d: string) => (/^\d{4}-\d{2}-\d{2}$/.test(d) ? `${d}T00:00:00+09:00` : d);

// path comes after the language segment and ends with a slash, like "/guide/"
export function pageMeta(
  lang: Lang,
  path: string,
  title: string,
  description: string,
  // article: dates of a dated article (the insights), the same strings as its Article JSON-LD
  // langs: the language versions that are indexed, when not all are (guild pages); hreflang lists only these
  opts: { noindex?: boolean; absoluteTitle?: boolean; image?: string; article?: { published: string; modified?: string }; langs?: readonly Lang[] } = {},
): Metadata {
  const url = `/${lang}${path}`;
  const image = ogImage(opts.image ?? `/og/default-${lang}.jpg`);
  description = metaDescription(description);
  return {
    title: opts.absoluteTitle ? { absolute: title } : title,
    description,
    // hreflang only on indexable pages: an alternate set pointing at noindex pages sends mixed signals
    alternates: opts.noindex ? { canonical: url } : { canonical: url, languages: languageAlternates(path, "", opts.langs) },
    openGraph: {
      ...(opts.article
        ? { type: "article" as const, publishedTime: isoDate(opts.article.published), modifiedTime: isoDate(opts.article.modified ?? opts.article.published) }
        : { type: "website" as const }),
      url,
      title,
      description,
      siteName: t(lang).siteName,
      locale: locales[lang].og,
      alternateLocale: langs.filter((l) => l !== lang).map((l) => locales[l].og),
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
    // Indexed pages allow the large image preview: without it Discover and search show no big thumbnail
    robots: opts.noindex ? { index: false, follow: true } : { "max-image-preview": "large" },
  };
}

// Spellings people type for the name, so a one-word search still finds the site
const altNames = ["Guildmarch", "GuildMarch"];

// The site as an entity: the same name, logo and address everywhere. Google reads the site name
// and icon for the whole domain, so WebSite names the bare address rather than one language
export function siteJsonLd(lang: Lang) {
  const d = t(lang);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#org`,
        name: "Guild March",
        alternateName: altNames,
        url: SITE_URL,
        // One entity for every language version, so the description stays in English
        description: "Unofficial weekly guild rankings for World of Warcraft: Forever: weekly scores, league ranks, tiers and territory from members' levels, achievements and honorable kills, from the public Blizzard Battle.net API.",
        logo: {
          "@type": "ImageObject",
          "@id": `${SITE_URL}/#logo`,
          url: `${SITE_URL}/images/logo/logo-mark-512.webp`,
          contentUrl: `${SITE_URL}/images/logo/logo-mark-512.webp`,
          width: 512,
          height: 512,
        },
        image: { "@id": `${SITE_URL}/#logo` },
        knowsLanguage: langs.map((l) => locales[l].hreflang),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#site`,
        name: d.siteName,
        alternateName: altNames,
        url: `${SITE_URL}/`,
        inLanguage: langs.map((l) => locales[l].hreflang),
        description: d.meta.home,
        publisher: { "@id": `${SITE_URL}/#org` },
      },
    ],
  };
}

// Names for the related links: the menu label of each page
export function pageName(lang: Lang, path: string) {
  const s = t(lang).site;
  const names: Record<string, string> = {
    "/": s.home, "/guide/": s.guide, "/ranks/": s.boards, "/map/": s.map, "/factions/": s.factions,
    "/guilds/": s.guilds, "/register/": s.register, "/weeks/": s.weeks, "/seasons/": s.seasons, "/opt-out/": s.optOut,
    "/glossary/": s.glossary, "/answers/": s.answers, "/reports/": s.reports, "/characters/": s.characters, "/insights/": s.insights, "/news/": s.news, "/population/": s.population, "/tiers/": s.tiers, "/badges/": s.badges,
    "/about/": s.about, "/contact/": s.contact, "/privacy/": s.privacy, "/terms/": s.terms,
  };
  return names[path] ?? path;
}
