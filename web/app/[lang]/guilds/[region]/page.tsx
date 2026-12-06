import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GuildFinder } from "@/components/GuildFinder";
import { PageHead, SiteShell } from "@/components/SiteShell";
import { RegionLinks } from "@/components/RegionLinks";
import { boardIndexable, factions, guildsSample, regions, rulesets, type Region } from "@/lib/data";
import { REGION_MIN, regionCards, regionListIndexable } from "@/lib/guild-regions";
import { isLang, locales, t } from "@/lib/i18n";
import { populationLink } from "@/lib/population-link";
import { pageMeta } from "@/lib/site";

// One region's registered guilds, for searches like "와우 포에버 북미 길드": the guild search
// (/guilds/) filters in the browser, so a region's list had no address of its own to show up under.
// Indexed once a region has enough guilds to be a list (lib/guild-regions.ts).

type Props = { params: Promise<{ lang: string; region: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return regions.map((region) => ({ region }));
}

const isRegion = (x: string): x is Region => (regions as string[]).includes(x);
const cardsOf = regionCards;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, region } = await params;
  if (!isLang(lang) || !isRegion(region)) return {};
  const d = t(lang).guilds;
  const where = d.regionNames[region];
  const n = cardsOf(region).length.toLocaleString(locales[lang].intl);
  const title = guildsSample() ? d.regionTitle(where) : d.regionMetaTitle(where, n);
  return pageMeta(lang, `/guilds/${region}/`, `${title} · ${t(lang).siteName}`, d.regionMeta(where, n), {
    noindex: !regionListIndexable(region),
  });
}

export default async function RegionGuilds({ params }: Props) {
  const { lang, region } = await params;
  if (!isLang(lang) || !isRegion(region)) notFound();
  const dict = t(lang);
  const d = dict.guilds;
  const j = dict.join;
  const where = d.regionNames[region];
  const cards = cardsOf(region);
  const n = cards.length.toLocaleString(locales[lang].intl);
  // Guild counts by realm type and faction, with the region's ranks and population pages for each realm type
  const split = rulesets.map((ruleset) => ({
    ruleset,
    counts: factions.map((f) => cards.filter((c) => c.ruleset === ruleset && c.faction === f).length),
    ranks: boardIndexable(region, ruleset) ? `/${lang}/ranks/${region}-${ruleset}/` : null,
    pop: populationLink(lang, region, ruleset),
  })).filter((x) => x.counts.some((c) => c > 0));

  return (
    <SiteShell lang={lang} path={`/guilds/${region}/`} scene="ruined-courtyard-duel" breadcrumb={d.regionTitle(where)}>
      <main className="page">
        <p className="page-kicker"><Link href={`/${lang}/guilds/`}>{d.title}</Link></p>
        <PageHead title={d.regionTitle(where)} lead={d.regionLead(where, n)} sample={guildsSample() ? dict.site.sample : undefined} />
        {cards.length < REGION_MIN && <p className="finder-count">{d.regionFew} <Link href={`/${lang}/register/`}>{dict.site.register}</Link></p>}
        {split.length > 0 && (
          <section className="frame region-split" aria-labelledby="split-title">
            <h2 className="frame-plate" id="split-title">{d.regionSplit}</h2>
            <ul>
              {split.map((x) => (
                <li key={x.ruleset}>
                  <strong>{j.rulesets[x.ruleset]}</strong>
                  <span>{factions.map((f, i) => `${j.factions[f]} ${x.counts[i]}`).join(" · ")}</span>
                  {(x.ranks || x.pop) && (
                    <span className="region-split-links">
                      {x.ranks && <Link href={x.ranks}>{dict.boards.title(j.regions[region], dict.factionsPage.ruleset[x.ruleset])}</Link>}
                      {x.ranks && x.pop && " · "}
                      {x.pop && <Link href={x.pop.href}>{x.pop.label}</Link>}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}
        <GuildFinder lang={lang} cards={cards} fixedRegion />
        <RegionLinks lang={lang} current={region} />
      </main>
    </SiteShell>
  );
}

