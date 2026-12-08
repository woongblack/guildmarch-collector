import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EmptyState } from "@/components/EmptyState";
import { LandList } from "@/components/LandList";
import { RegionPanel, RegionProvider, RegionTabs } from "@/components/RegionTabs";
import { SiteShell } from "@/components/SiteShell";
import { TerritoryMapView } from "@/components/TerritoryMap";
import { isLang, locales, t } from "@/lib/i18n";
import { mapCentres, mapRegions, regionLabels, seasonList, seasonMaps, seasonResult, shownRegions, type Region, type SeasonHolder } from "@/lib/data";
import { regionNames } from "@/lib/map-regions";
import { SEASON_TITLES } from "@/lib/season";
import { pageMeta } from "@/lib/site";
import { seasonRange } from "@/lib/weeks";

type Props = { params: Promise<{ lang: string; season: string }> };

export const dynamicParams = false;

// Static export needs at least one page, so season 1 stands in (unindexed, saying when it closes) until it ends
export function generateStaticParams() {
  const done = seasonList();
  return (done.length ? done.map((s) => s.season) : [1]).map((s) => ({ season: String(s) }));
}

// Seasons are four weeks (pipeline/time.ts), so a season still being played has its weeks from its number
const weeksOf = (season: number) => seasonList().find((s) => s.season === season) ?? { season, from: season * 4 - 3, to: season * 4 };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, season } = await params;
  if (!isLang(lang)) return {};
  const d = t(lang);
  const n = Number(season);
  const w = weeksOf(n);
  return pageMeta(lang, `/seasons/${season}/`, `${d.seasons.seasonTitle(n)} · ${d.siteName}`, d.seasons.seasonMeta(n, seasonRange(lang, w.from, w.to)), {
    noindex: !seasonList().some((s) => s.season === n),
  });
}

export default async function Season({ params }: Props) {
  const { lang, season } = await params;
  if (!isLang(lang)) notFound();
  const dict = t(lang);
  const d = dict.seasons;
  const n = Number(season);
  const all = seasonList().map((s) => s.season);
  const i = all.indexOf(n);
  const w = weeksOf(n);
  const prev = i > 0 ? all[i - 1] : null;
  const next = i >= 0 && i < all.length - 1 ? all[i + 1] : null;
  const regions = shownRegions().flatMap((region) => {
    const r = seasonResult(region, n);
    return r && r.maps.length ? [{ region, ...r }] : [];
  });
  const mapped = regions.map((r) => r.region);
  const initial: Region = mapped.includes(locales[lang].home) ? locales[lang].home : mapped[0];
  const guild = (region: Region, linked: boolean, h: SeasonHolder) =>
    linked ? <Link href={`/${lang}/guild/${region}/${h.id}/`}>{h.name}</Link> : h.name;

  return (
    <SiteShell lang={lang} path={`/seasons/${season}/`} scene="hall-of-banners" breadcrumb={d.seasonTitle(n)}>
      <main className="page page-wide">
        <div className="page-head chronicle">
          <p className="page-kicker"><Link href={`/${lang}/seasons/`}>{d.title}</Link></p>
          <h1>{d.seasonTitle(n)}</h1>
          <p className="chronicle-range">{d.weeksLabel(w.from, w.to)} · {seasonRange(lang, w.from, w.to)}</p>
        </div>

        {i < 0 && <div className="frame"><EmptyState text={d.pending} lang={lang} /></div>}
        {i >= 0 && !regions.length && <p className="finder-empty">{d.none}</p>}

        {/* Every region's titles and land ranking are in the HTML; only the map below sits behind the region tabs */}
        {regions.flatMap((r) => r.maps.map((m) => (
          <section key={`${r.region}-${m.ruleset}`} className="frame" aria-labelledby={`season-${r.region}-${m.ruleset}`}>
            <h2 className="frame-plate" id={`season-${r.region}-${m.ruleset}`}>{dict.join.regions[r.region]} · {dict.factionsPage.ruleset[m.ruleset]}</h2>
            <p className="finder-count">{d.stats(m.guilds, m.claimed, m.captured, m.lords)}</p>
            <ul className="season-list">
              {SEASON_TITLES.map((title) => {
                const reward = dict.mapPage.seasonRewards.find((x) => x.id === title)!;
                const holders = m.titles[title];
                return (
                  <li key={title}>
                    <img src={`/images/awards/${title}-192.webp`} alt="" width={72} height={72} loading="lazy" />
                    <div>
                      <strong><Link href={`/${lang}/badges/${title}/`}>{reward.name}</Link></strong>
                      <span>
                        {holders.length
                          ? holders.map((h, k) => <span key={h.id} style={{ display: "inline" }}>{k > 0 && ", "}{guild(r.region, r.linked, h)}</span>)
                          : d.noHolder}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
            <h3 className="finder-count">{d.landRank}</h3>
            <LandList lang={lang} region={r.region} rows={m.top} linked={r.linked} />
          </section>
        )))}

        {regions.length > 0 && (
          <section aria-labelledby="season-map">
            <div className="page-head">
              <h2 id="season-map">{d.finalMap}</h2>
              <p className="page-lead">{d.finalMapLead}</p>
            </div>
            <RegionProvider initial={initial}>
              <RegionTabs regions={mapped} names={dict.join.regions} label={dict.site.region} />
              {mapped.map((region) => (
                <RegionPanel key={region} region={region}>
                  <TerritoryMapView lang={lang} maps={seasonMaps(region, n)} regions={mapRegions()} regionNames={regionNames(lang)} labels={regionLabels()} centres={mapCentres()} />
                </RegionPanel>
              ))}
            </RegionProvider>
            <p className="page-note tmap-note">{dict.mapPage.note}</p>
          </section>
        )}

        {(prev || next) && (
          <nav className="week-pager" aria-label={d.all}>
            {prev ? <Link href={`/${lang}/seasons/${prev}/`}>← {d.prev}</Link> : <span />}
            {next ? <Link href={`/${lang}/seasons/${next}/`}>{d.next} →</Link> : <span />}
          </nav>
        )}
      </main>
    </SiteShell>
  );
}
