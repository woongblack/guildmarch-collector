import type { MetadataRoute } from "next";
import { answers } from "@/lib/answers";
import { liveSlugs } from "@/lib/answers-live";
import { insights } from "@/lib/insights";
import { news } from "@/lib/news";
import { reportList, reportNotes } from "@/lib/report";
import { regionListIndexable } from "@/lib/guild-regions";
import { guildsSample, population, regions, boardIndexable, boards, closedWeeks, factions, guildDetail, guildIds, guildIndexable, isSample, lastRun, placeIndexable, seasonList, sideIndexable } from "@/lib/data";
import { FIRST_WEEK } from "@/server/types";
import { terms } from "@/lib/glossary";
import { POP_MIN } from "@/lib/population-link";
import { tierSlugs } from "@/lib/league";
import { regionSlugs } from "@/lib/map-regions";
import { langs } from "@/lib/i18n";
import { guildLangs, languageAlternates, SITE_URL } from "@/lib/site";

// Every indexable page, for app/sitemap.ts (all of them) and app/sitemaps/sitemap.ts (in parts).
// Written at build time with each deploy. lastmod is the day a page's content last changed:
// the last run for data pages, the article date for reports and answers, and left out for pages
// whose text only changes with a code edit, so the daily build doesn't stamp every page as new.
// A closed week's page changed when the week closed; a guild page changed at the last run only if
// the guild has points in the open week, otherwise when its last week closed.

const WEEK = 7 * 86_400_000;
// Week n (from 1) closes when week n + 1 starts. Weeks 1 and 2 were scored again and closed anew on
// 2026-12-04 after the collection gap (pipeline/repair-weeks.ts), so their pages date from then
const REWRITTEN: Record<number, string> = { 1: "2026-12-04", 2: "2026-12-04" };
const closedAt = (n: number) => new Date(REWRITTEN[n] ?? FIRST_WEEK + n * WEEK);

const badges = ["rank-1", "rank-2", "rank-3", "streak", "climber", "newcomer", "levels", "achievements", "honor", "season-leader", "continent-ruler", "unbroken-hold", "comeback"];
const pages = ["/", "/guilds/", "/map/", "/factions/", "/guide/", "/register/", "/opt-out/", "/answers/", "/about/", "/contact/", "/privacy/", "/terms/"];

export function sitemapEntries(): MetadataRoute.Sitemap {
  const run = new Date(lastRun() ?? Date.now());
  // Each entry lists every language version, matching the hreflang links on the page
  const entry = (path: string, lastModified?: Date, only: readonly (typeof langs)[number][] = langs) =>
    only.map((lang) => ({
      url: `${SITE_URL}/${lang}${path}`,
      ...(lastModified ? { lastModified } : {}),
      alternates: { languages: languageAlternates(path, SITE_URL, only) },
    }));
  const newest = (dates: string[]) => new Date(dates.reduce((a, b) => (a > b ? a : b)));
  // Guild pages in the languages they're indexed in (guildLangs)
  const guildChanged = (id: string) => {
    const weeks = guildDetail(id)?.weeks ?? [];
    const open = weeks.find((w) => !w.closed);
    const closed = weeks.filter((w) => w.closed).at(-1);
    if ((open && open.total > 0) || !closed) return run;
    const at = closedAt(closed.week);
    return at < run ? at : run;
  };
  const guilds = guildIds().filter((g) => guildIndexable(g.id)).map((g) => entry(`/guild/${g.region}/${g.id}/`, guildChanged(g.id), guildLangs(g.region)));
  // Data pages (regions, factions, past weeks, map regions) join once real data fills them; until then
  // they are noindex. Rules pages (answers, glossary, tiers, badges) are always listed.
  const ranked = boards().filter((b) => boardIndexable(b.region, b.ruleset)).map((b) => `/ranks/${b.slug}/`);
  const weeks = isSample() ? [] : closedWeeks().map((w) => `/weeks/${w}/`);
  // A finished season's page changed when its last week closed
  const seasons = new Map(seasonList().map((s) => [`/seasons/${s.season}/`, closedAt(s.to)]));
  const lastSeason = seasonList().at(-1);
  // Reports join with the owner's notes (in any language); without them they repeat the tables
  const reports = isSample() ? [] : reportList().filter((r) => langs.some((l) => reportNotes(r.week, r.region, l).length)).map((r) => `/reports/${r.week}/${r.region}/`);
  const placed = boards().flatMap((b) => {
    const ruled = regionSlugs.filter((_, i) => placeIndexable(b.region, b.ruleset, i));
    return ruled.length ? [`/map/${b.slug}/`, ...ruled.map((x) => `/map/${b.slug}/${x}/`)] : [];
  });
  const data = [
    "/", "/guilds/", "/map/", "/factions/",
    ...regions.filter(regionListIndexable).map((r) => `/guilds/${r}/`),
    ...(guildsSample() ? [] : ["/characters/"]),
    ...(population().some((g) => g.characters >= POP_MIN) ? ["/population/"] : []),
    ...population().filter((g) => g.characters >= POP_MIN).map((g) => `/population/${g.region}-${g.ruleset}/`),
    ...(reportList().length && !isSample() ? ["/reports/", ...reports] : []),
    ...(ranked.length ? ["/ranks/", ...ranked] : []),
    ...(weeks.length ? ["/weeks/", ...weeks] : []),
    ...(lastSeason ? ["/seasons/", ...seasons.keys()] : []),
    ...boards().flatMap((b) => factions.filter((f) => sideIndexable(b.region, b.ruleset, f)).map((f) => `/ranks/${b.slug}/${f}/`)),
    ...placed,
  ];
  const fixed = [
    ...pages.filter((p) => !data.includes(p) && p !== "/answers/"),
    "/glossary/",
    ...terms.map((x) => `/glossary/${x.slug}/`),
    "/tiers/",
    ...tierSlugs.map((x) => `/tiers/${x}/`),
    "/badges/",
    ...badges.map((x) => `/badges/${x}/`),
  ];
  // The bare address is a page of its own (the English home, canonical to itself; app/(root))
  const root = { url: `${SITE_URL}/`, lastModified: run, alternates: { languages: languageAlternates("/", SITE_URL) } };
  return [
    root,
    ...data.map((p) => {
      const week = /^\/weeks\/(\d+)\/$/.exec(p);
      if (p === "/seasons/") return entry(p, closedAt(lastSeason!.to));
      return entry(p, week ? closedAt(Number(week[1])) : seasons.get(p) ?? run);
    }),
    ...guilds,
    ...(news.length ? entry("/news/", newest(news.map((x) => x.updated ?? x.date))) : []),
    ...news.map((x) => entry(`/news/${x.slug}/`, new Date(x.updated ?? x.date))),
    ...entry("/insights/", newest(insights.map((x) => x.updated ?? x.date))),
    ...insights.map((x) => entry(`/insights/${x.slug}/`, new Date(x.updated ?? x.date))),
    ...entry("/answers/", newest(answers.map((a) => a.updated))),
    // Answers with figures change with each update
    ...answers.map((a) => entry(`/answers/${a.slug}/`, liveSlugs.has(a.slug) && !isSample() ? run : new Date(a.updated))),
    ...fixed.map((p) => entry(p)),
  ].flat();
}
