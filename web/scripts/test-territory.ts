// Checks the territory rules (R-21) on the real cell map with the mock season's tiers.
// Run from web/: node scripts/test-territory.ts
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { AFFILIATION, mockSeason } from "../lib/mock-season.ts";
import { regionCount } from "../lib/map-regions.ts";
import { claimMultiplier, provisionalWeek, runTerritory, type MapCells, type TerritoryGuild } from "../lib/territory.ts";
import { SEASON_RULES, SEASON_TITLES, cellCounts, continents, landRanks, seasonTitles, type SeasonWeek } from "../lib/season.ts";

const map: MapCells = JSON.parse(readFileSync(new URL("../lib/map-cells.json", import.meta.url), "utf8"));
const closed = mockSeason().filter((t) => t.closed);
let failed = 0;
const check = (name: string, fn: () => void) => {
  try { fn(); console.log(`ok    ${name}`); } catch (e) { failed++; console.log(`FAIL  ${name}\n      ${e instanceof Error ? e.message : e}`); }
};

check("map: every cell has a neighbour, neighbours are mutual", () => {
  assert.ok(map.cells > 1900 && map.cells <= 2000, `${map.cells} cells`);
  map.neighbours.forEach((ns, i) => {
    assert.ok(ns.length > 0, `cell ${i} alone`);
    for (const j of ns) assert.ok(map.neighbours[j].includes(i), `${i}-${j} one way`);
  });
});

check("regions: every region named, each one joined up on its own continent", () => {
  assert.equal(map.regions, regionCount, `${map.regions} regions, ${regionCount} names`);
  for (let r = 0; r < map.regions; r++) {
    const cells = map.region.flatMap((x, i) => (x === r ? [i] : []));
    assert.ok(cells.length >= 15, `region ${r}: ${cells.length} cells`);
    const seen = new Set([cells[0]]);
    for (const stack = [cells[0]]; stack.length; ) for (const v of map.neighbours[stack.pop()!]) {
      if (map.region[v] === r && !seen.has(v)) { seen.add(v); stack.push(v); }
    }
    // Small islands may sit apart from their region across water, but most of it must touch
    assert.ok(seen.size >= cells.length * 0.8, `region ${r}: ${seen.size} of ${cells.length} cells joined`);
  }
});

check("multiplier fills the map in about 2.5 weeks, never below 1", () => {
  assert.equal(claimMultiplier(2000, 9), 42);
  assert.equal(claimMultiplier(2000, 100), 4);
  assert.equal(claimMultiplier(2000, 5000), 1);
});

for (const ruleset of ["pvp", "normal"] as const) {
  const weeks: TerritoryGuild[][] = closed.map((t) => t.guilds.filter((g) => AFFILIATION[g.id].ruleset === ruleset)
    .map((g) => ({ id: g.id, status: g.status, tier: g.tier ?? 0, registeredAt: g.registeredAt })));
  const run = runTerritory(map, weeks);
  const count = (w: number, id: string) => run[w].owner.filter((o) => o === id).length;

  check(`${ruleset}: replaying the march log rebuilds each week's map exactly (R-30)`, () => {
    let owner: (string | null)[] = Array(map.cells).fill(null);
    run.forEach((w, k) => {
      for (const g of weeks[k]) if (g.status === "not-found") owner = owner.map((o) => (o === g.id ? null : o));
      const heldAtStart = new Map<string, number>();
      for (const o of owner) if (o) heldAtStart.set(o, (heldAtStart.get(o) ?? 0) + 1);
      const lost = new Map<string, number>();
      let claims = 0, captures = 0, far = 0, lastRound = 0;
      for (const e of w.events) {
        assert.ok(e.round >= lastRound, `week ${k + 1}: rounds go forward`);
        lastRound = e.round;
        if (e.kind === "hold") {
          assert.equal(owner[e.cell], e.from, `week ${k + 1}: hold on a cell ${e.from} owns`);
          if (e.reason === "capital") assert.ok(Object.values(w.capitals).includes(e.cell), `week ${k + 1}: capital hold on a capital`);
          else assert.equal(lost.get(e.from) ?? 0, Math.floor((heldAtStart.get(e.from) ?? 0) / 2), `week ${k + 1}: cap hold only at the cap`);
          continue;
        }
        if (e.kind !== "capital") {
          assert.equal(owner[e.cell], e.from, `week ${k + 1}: ${e.kind} takes the cell from its owner`);
          if (e.kind === "capture") { captures++; lost.set(e.from!, (lost.get(e.from!) ?? 0) + 1); } else claims++;
          if (e.far) far++;
        }
        owner[e.cell] = e.guild;
      }
      assert.deepEqual(owner, w.owner, `week ${k + 1}: replay matches the stored map`);
      assert.equal(claims, w.claimed);
      assert.equal(captures, w.captured);
      assert.equal(far, w.expeditions);
    });
  });

  check(`${ruleset}: a forecast from today's ranks runs on the same engine (R-31)`, () => {
    const open = mockSeason().at(-1)!;
    const ids = new Set(weeks.flat().map((g) => g.id));
    const next = provisionalWeek(open, ids);
    assert.ok(next.some((g) => g.tier > 0), "some guild has a provisional tier");
    const ahead = runTerritory(map, [...weeks, next]);
    assert.deepEqual(ahead.slice(0, -1).map((w) => w.owner), run.map((w) => w.owner), "closed weeks unchanged");
  });

  check(`${ruleset}: same input, same map`, () => {
    assert.deepEqual(runTerritory(map, weeks), run);
  });

  check(`${ruleset}: every ranked guild has a capital it still holds`, () => {
    run.forEach((w, k) => {
      for (const g of weeks[k].filter((x) => x.status === "ranked")) {
        const c = w.capitals[g.id];
        assert.ok(c !== undefined, `week ${k + 1} ${g.id} no capital`);
        assert.equal(w.owner[c], g.id, `week ${k + 1} ${g.id} lost its capital`);
      }
    });
  });

  check(`${ruleset}: capitals never move`, () => {
    for (let k = 1; k < run.length; k++) for (const [id, c] of Object.entries(run[k - 1].capitals)) {
      if (run[k].capitals[id] !== undefined) assert.equal(run[k].capitals[id], c, id);
    }
  });

  check(`${ruleset}: nobody loses more than half in a week`, () => {
    for (let k = 1; k < run.length; k++) for (const id of Object.keys(run[k - 1].capitals)) {
      const before = count(k - 1, id);
      const after = count(k, id);
      const lost = run[k - 1].owner.filter((o, i) => o === id && run[k].owner[i] !== id).length;
      assert.ok(lost <= Math.floor(before / 2), `week ${k + 1} ${id}: lost ${lost} of ${before}, now ${after}`);
    }
  });

  check(`${ruleset}: only ranked guilds gain land`, () => {
    run.forEach((w, k) => {
      for (const g of weeks[k].filter((x) => x.status !== "ranked")) {
        const before = k ? count(k - 1, g.id) : 0;
        assert.ok(count(k, g.id) <= before, `week ${k + 1} ${g.id} grew while ${g.status}`);
      }
    });
  });

  check(`${ruleset}: a lord holds more than half of its region`, () => {
    const w = run[run.length - 1];
    for (const [r, id] of Object.entries(w.lords)) {
      const cells = w.owner.filter((_, i) => map.region[i] === Number(r));
      assert.ok(cells.filter((o) => o === id).length * 2 > cells.length, `region ${r}`);
    }
  });

  check(`${ruleset}: map nearly full by week 3, taking starts by then`, () => {
    const last = run[run.length - 1];
    const empty = last.owner.filter((o) => o === null).length;
    assert.ok(empty < map.cells * 0.1, `${empty} empty`);
    assert.ok(last.captured > 0, "no captures");
    console.log(`      week by week: ${run.map((w, k) => `w${k + 1} x${w.multiplier} +${w.claimed} taken ${w.captured} empty ${w.owner.filter((o) => o === null).length}`).join(" | ")}`);
  });
}

// Season titles (R-21 rewards) on the mock season played to the end of its fourth week
const season = mockSeason(31).filter((t) => t.closed);

check("season: the mock season closes four weeks", () => {
  assert.equal(season.length, 4);
});

check("season: two continents cover the map, the larger one first", () => {
  const c = continents(map);
  assert.equal(c.length, map.cells);
  const size = [0, 1].map((k) => c.filter((x) => x === k).length);
  assert.equal(size[0] + size[1], map.cells, "every cell on a continent");
  assert.ok(size[0] >= size[1] && size[1] > map.cells * 0.3, `${size[0]} and ${size[1]} cells`);
  map.neighbours.forEach((ns, i) => { for (const j of ns) assert.equal(c[i], c[j], `cells ${i} and ${j} touch across continents`); });
});

check("season: land ranks share a place on equal cells and skip the next", () => {
  const r = landRanks(["a", "a", "a", "b", "b", "c", "c", "d", null]);
  assert.deepEqual([r.get("a"), r.get("b"), r.get("c"), r.get("d")], [1, 2, 2, 4]);
});

check("season: on a small made-up map, only the top of the land ranking keeps an unbroken hold and only the biggest climb is a comeback", () => {
  // Twelve cells in a row on one continent; guilds a to e. Week 1: a 1, b 3, c 3, d 2, e 1. Week 2: a 5, b 3, c 2, d 1, e 1
  const tiny: MapCells = { cells: 12, regions: 1, neighbours: Array.from({ length: 12 }, (_, i) => [i - 1, i + 1].filter((j) => j >= 0 && j < 12)), centre: Array.from({ length: 12 }, (_, i) => [i, 0] as [number, number]), size: Array(12).fill(1), region: Array(12).fill(0) };
  const w1 = ["a", "b", "b", "b", "c", "c", "c", "d", "d", "e", null, null];
  const w2 = ["a", "a", "a", "a", "a", "b", "b", "b", "c", "c", "d", "e"];
  const everyone = ["a", "b", "c", "d", "e"];
  const t = seasonTitles(tiny, [
    { owner: w1, ranked: everyone, events: [] },
    // d lost a cell to c; nobody else was robbed
    { owner: w2, ranked: everyone, events: [{ round: 1, kind: "capture", guild: "c", cell: 8, from: "d", far: false, src: 7 }] },
  ]);
  assert.deepEqual(t["season-leader"], ["a"]);
  // Five guilds hold land, so the top 10% is one place: b, c and e were never robbed either but sit lower
  assert.deepEqual(t["unbroken-hold"], ["a"]);
  // a climbed from fourth to first; e from fourth to fourth, b from first to second
  assert.deepEqual(t.comeback, ["a"]);
  // a holds 5 of 12 cells, not more than half
  assert.deepEqual(t["continent-ruler"], []);
});

for (const ruleset of ["pvp", "normal"] as const) {
  const input: TerritoryGuild[][] = season.map((t) => t.guilds.filter((g) => AFFILIATION[g.id].ruleset === ruleset)
    .map((g) => ({ id: g.id, status: g.status, tier: g.tier ?? 0, registeredAt: g.registeredAt })));
  const run = runTerritory(map, input);
  const weeks: SeasonWeek[] = run.map((w, k) => ({ owner: w.owner, ranked: input[k].filter((g) => g.status === "ranked").map((g) => g.id), events: w.events }));
  const titles = seasonTitles(map, weeks);
  const cells = cellCounts(run[3].owner);

  check(`season ${ruleset}: the land leader holds the most cells, and only guilds with land get titles`, () => {
    const most = Math.max(...cells.values());
    assert.ok(titles["season-leader"].length >= 1);
    for (const id of titles["season-leader"]) assert.equal(cells.get(id), most, id);
    for (const [id, n] of cells) if (n === most) assert.ok(titles["season-leader"].includes(id), `${id} left out`);
    for (const t of SEASON_TITLES) for (const id of titles[t]) assert.ok((cells.get(id) ?? 0) > 0, `${t} ${id} holds no land`);
  });

  check(`season ${ruleset}: a continent ruler holds more than half of a continent`, () => {
    const c = continents(map);
    for (const id of titles["continent-ruler"]) {
      assert.ok([0, 1].some((k) => run[3].owner.filter((o, i) => o === id && c[i] === k).length * 2 > c.filter((x) => x === k).length), id);
    }
  });

  check(`season ${ruleset}: an unbroken hold was ranked every week, never lost a cell and ended in the top ${SEASON_RULES.unbrokenTopShare * 100}% by land`, () => {
    const places = landRanks(run[3].owner);
    const cut = Math.max(1, Math.ceil(cells.size * SEASON_RULES.unbrokenTopShare));
    for (const id of titles["unbroken-hold"]) {
      assert.ok(places.get(id)! <= cut, `${id} is place ${places.get(id)}, the cut is ${cut}`);
      assert.ok(weeks.every((w) => w.ranked.includes(id)), `${id} missed a week`);
      // Counted from the maps too: a cell held when one week closed is still held at the next
      for (let k = 1; k < run.length; k++) run[k - 1].owner.forEach((o, i) => { if (o === id) assert.equal(run[k].owner[i], id, `${id} lost cell ${i} in week ${k + 1}`); });
    }
    const taken = new Set(run.flatMap((w) => w.events.flatMap((e) => (e.kind === "capture" && e.from ? [e.from] : []))));
    for (const id of cells.keys()) {
      if (places.get(id)! <= cut && !taken.has(id) && weeks.every((w) => w.ranked.includes(id))) assert.ok(titles["unbroken-hold"].includes(id), `${id} left out`);
    }
  });

  check(`season ${ruleset}: the comeback is the biggest climb in the land ranking, ${SEASON_RULES.comebackPlaces} places or more`, () => {
    const before = landRanks(run[0].owner);
    const after = landRanks(run[3].owner);
    const climb = (id: string) => (before.has(id) ? before.get(id)! - after.get(id)! : -Infinity);
    const best = Math.max(...[...after.keys()].map(climb));
    for (const id of after.keys()) assert.equal(titles.comeback.includes(id), best >= SEASON_RULES.comebackPlaces && climb(id) === best, id);
  });

  check(`season ${ruleset}: same season, same titles`, () => {
    assert.deepEqual(seasonTitles(map, weeks), titles);
    assert.deepEqual(seasonTitles(map, []), { "season-leader": [], "continent-ruler": [], "unbroken-hold": [], comeback: [] });
    console.log(`      ${SEASON_TITLES.map((t) => `${t}: ${titles[t].join(", ") || "none"}`).join(" | ")}`);
  });
}

console.log(failed ? `\n${failed} failed` : "\nall passed");
process.exit(failed ? 1 : 0);
