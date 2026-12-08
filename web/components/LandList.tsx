import Link from "next/link";
import { t, type Lang } from "@/lib/i18n";
import type { Region, Ruleset, SeasonHolder } from "@/lib/data";

// Guilds by land at the end of a season: place in the land ranking, cells and regions ruled.
// Rows carry their own region and ruleset when one list mixes maps (the season title pages)
export function LandList({ lang, region, rows, linked }: {
  lang: Lang;
  region?: Region;
  rows: (SeasonHolder & { region?: Region; ruleset?: Ruleset })[];
  linked: boolean;
}) {
  const dict = t(lang);
  const d = dict.seasons;
  const j = dict.join;
  return (
    <ol className="finder-rows">
      <li className="finder-head" aria-hidden="true">
        <span>{dict.guilds.columns.guild}</span>
        <span>{d.landRank}</span>
        <span className="num">{d.cells}</span>
        <span className="num">{d.lords}</span>
      </li>
      {rows.map((h) => {
        const body = (
          <>
            <span className="finder-name">
              <strong>{h.name}</strong>
              <span className="tags">
                {h.region && <>{j.regions[h.region]} · </>}
                {h.ruleset && <>{j.rulesets[h.ruleset]} · </>}
                <span className={`faction-${h.faction}`}>{j.factions[h.faction]}</span>
              </span>
            </span>
            <span className="finder-standing">{d.place(h.place)}</span>
            <span className="num finder-score">{h.cells.toLocaleString()}</span>
            <span className="num">{h.lords}</span>
          </>
        );
        return (
          <li key={`${h.region ?? region}-${h.id}`}>
            {linked ? <Link className="finder-row" href={`/${lang}/guild/${h.region ?? region}/${h.id}/`}>{body}</Link> : <div className="finder-row">{body}</div>}
          </li>
        );
      })}
    </ol>
  );
}
