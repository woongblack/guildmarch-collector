import Link from "next/link";
import { regions, type Region } from "@/lib/data";
import { regionListIndexable } from "@/lib/guild-regions";
import { t, type Lang } from "@/lib/i18n";

// Links to the region guild lists that are indexed, so each is a click from the guild search and the others
export function RegionLinks({ lang, current }: { lang: Lang; current?: Region }) {
  const d = t(lang).guilds;
  const shown = regions.filter((r) => r !== current && regionListIndexable(r));
  if (!shown.length) return null;
  return (
    <p className="finder-foot">
      {d.byRegion}:{" "}
      {shown.map((r, i) => (
        <span key={r}>{i > 0 && " · "}<Link href={`/${lang}/guilds/${r}/`}>{d.regionTitle(d.regionNames[r])}</Link></span>
      ))}
    </p>
  );
}
