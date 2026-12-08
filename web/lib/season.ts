// Season titles of the territory map (R-21 rewards). Pure functions: a finished season's weeks in,
// the guilds that earned each title out. A season's titles are worked out once, when its last week
// has marched, and stored (territory_season); later rule changes never touch an earlier season.
import type { MapCells, MarchEvent } from "./territory.ts";

export const SEASON_TITLES = ["season-leader", "continent-ruler", "unbroken-hold", "comeback"] as const;
export type SeasonTitle = (typeof SEASON_TITLES)[number];
export type SeasonTitles = Record<SeasonTitle, string[]>;

// Settled on 2026-12-08, before the first season closed. On the real maps the drafts (any guild
// never robbed; any climb of three places) went to most of a crowded map, so both were narrowed.
export const SEASON_RULES = {
  // Unbroken hold: must also end within this share of the land ranking, counted over the guilds
  // holding land and never fewer than one place
  unbrokenTopShare: 0.1,
  // Comeback: the biggest climb in the land ranking between the season's first and last week, and
  // only when it is at least this many places
  comebackPlaces: 3,
};

// One closed week of one map: who held each cell, who was ranked, and the march log
export type SeasonWeek = { owner: (string | null)[]; ranked: string[]; events: MarchEvent[] };

// Continent index (0 or 1) per cell. The continents are the two largest landmasses of the cell
// map; a smaller island counts with the continent nearest to it.
export function continents(map: MapCells): number[] {
  const part: number[] = Array(map.cells).fill(-1);
  const sizes: number[] = [];
  for (let s = 0; s < map.cells; s++) {
    if (part[s] >= 0) continue;
    const k = sizes.length;
    let n = 0;
    part[s] = k;
    for (const stack = [s]; stack.length; n++) {
      for (const v of map.neighbours[stack.pop()!]) if (part[v] < 0) { part[v] = k; stack.push(v); }
    }
    sizes.push(n);
  }
  const main = sizes.map((n, k) => [n, k]).sort((a, b) => b[0] - a[0]).slice(0, 2).map(([, k]) => k);
  const near = (cell: number) => {
    let best = 0;
    let d = Infinity;
    for (let i = 0; i < map.cells; i++) {
      const c = main.indexOf(part[i]);
      if (c < 0) continue;
      const x = Math.hypot(map.centre[i][0] - map.centre[cell][0], map.centre[i][1] - map.centre[cell][1]);
      if (x < d) { d = x; best = c; }
    }
    return best;
  };
  return part.map((k, i) => (main.includes(k) ? main.indexOf(k) : near(i)));
}

export function cellCounts(owner: (string | null)[]) {
  const cells = new Map<string, number>();
  for (const o of owner) if (o) cells.set(o, (cells.get(o) ?? 0) + 1);
  return cells;
}

// Place in the land ranking for every guild holding land: most cells first, equal counts share a
// place and the next place skips (1, 2, 2, 4)
export function landRanks(owner: (string | null)[]) {
  const sorted = [...cellCounts(owner)].sort((a, b) => b[1] - a[1]);
  const ranks = new Map<string, number>();
  sorted.forEach(([id, n], i) => ranks.set(id, i > 0 && sorted[i - 1][1] === n ? ranks.get(sorted[i - 1][0])! : i + 1));
  return ranks;
}

export function seasonTitles(map: MapCells, weeks: SeasonWeek[]): SeasonTitles {
  const titles: SeasonTitles = { "season-leader": [], "continent-ruler": [], "unbroken-hold": [], comeback: [] };
  const first = weeks[0];
  const last = weeks.at(-1);
  if (!first || !last) return titles;
  const cells = cellCounts(last.owner);
  const most = Math.max(0, ...cells.values());

  // Most cells when the season ended; equal counts share the title
  if (most > 0) titles["season-leader"] = [...cells].filter(([, n]) => n === most).map(([id]) => id);

  // More than half of one continent when the season ended
  const continent = continents(map);
  const size = [0, 0];
  const held = [new Map<string, number>(), new Map<string, number>()];
  last.owner.forEach((o, i) => {
    size[continent[i]]++;
    if (o) held[continent[i]].set(o, (held[continent[i]].get(o) ?? 0) + 1);
  });
  for (const k of [0, 1]) for (const [id, n] of held[k]) if (n * 2 > size[k] && !titles["continent-ruler"].includes(id)) titles["continent-ruler"].push(id);

  // Ranked every week of the season, never had a cell taken, and ended near the top of the land ranking
  const after = landRanks(last.owner);
  const cut = Math.max(1, Math.ceil(cells.size * SEASON_RULES.unbrokenTopShare));
  const lost = new Set(weeks.flatMap((w) => w.events.flatMap((e) => (e.kind === "capture" && e.from ? [e.from] : []))));
  titles["unbroken-hold"] = [...cells.keys()].filter((id) => after.get(id)! <= cut && !lost.has(id) && weeks.every((w) => w.ranked.includes(id)));

  // The biggest climb in the land ranking from the first week to the last; needs land in both
  // weeks, and equal climbs share the title
  if (weeks.length > 1) {
    const before = landRanks(first.owner);
    const climbs = [...after].flatMap(([id, r]) => (before.has(id) ? [[id, before.get(id)! - r] as const] : []));
    const best = Math.max(0, ...climbs.map(([, n]) => n));
    if (best >= SEASON_RULES.comebackPlaces) titles.comeback = climbs.filter(([, n]) => n === best).map(([id]) => id);
  }

  // Strongest holding first, then guild id, so the stored record never depends on map order
  const order = (a: string, b: string) => (cells.get(b) ?? 0) - (cells.get(a) ?? 0) || Number(a) - Number(b) || (a < b ? -1 : a > b ? 1 : 0);
  for (const t of SEASON_TITLES) titles[t].sort(order);
  return titles;
}
