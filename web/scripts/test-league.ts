// Checks the dungeon and raid scoring (R-15) in lib/league.ts on hand-made snapshots.
// Run from web/: node scripts/test-league.ts
import assert from "node:assert/strict";
import { SCORED_STATISTICS } from "../lib/instances.ts";
import { RULES, scoreGuild, type CharacterSnapshot, type TrackedGuild } from "../lib/league.ts";

// Made-up statistic IDs for the test: one level-60 dungeon, one raid; "low" is a dungeon not listed
SCORED_STATISTICS["9001"] = "dungeon";
SCORED_STATISTICS["9002"] = "raid";

const DAY = 86_400_000;
const snap = (level: number, bossKills: Record<string, number> | null | undefined): CharacterSnapshot =>
  ({ level, achievements: [], honorableKills: 0, lastLogin: 8 * DAY, bossKills });

// One guild, one member, scored in week 1 (days 7-13): start on day 7, now on day 10
function member(start: CharacterSnapshot, now: CharacterSnapshot) {
  const ids = ["1", "2", "3", "4", "5"];
  const view = (s: CharacterSnapshot) => ({ roster: ids, characters: Object.fromEntries(ids.map((id) => [id, id === "1" ? s : snap(30, null)])) });
  const g: TrackedGuild = { id: "g", name: "G", registeredAt: 0, views: [] };
  g.views[7] = view(start);
  g.views[10] = view(now);
  const row = scoreGuild(g, 1, 10, 0, () => false);
  return row.members_detail.find((m) => m.id === "1")!;
}

const checks: [string, () => void][] = [
  ["listed dungeon and raid kills score; unlisted ones don't", () => {
    const m = member(snap(60, { "9001": 3, "9002": 1, low: 5 }), snap(60, { "9001": 5, "9002": 3, low: 40 }));
    assert.equal(m.parts.dungeons, 2 * RULES.dungeonBoss);
    assert.equal(m.parts.raids, 2 * RULES.raidBoss);
  }],
  ["a statistic missing at week start counts from 0", () => {
    const m = member(snap(60, {}), snap(60, { "9002": 2 }));
    assert.equal(m.parts.raids, 2 * RULES.raidBoss);
  }],
  ["dungeon points stop at the weekly cap", () => {
    const m = member(snap(60, { "9001": 0 }), snap(60, { "9001": 50 }));
    assert.equal(m.parts.dungeons, RULES.dungeonCapPerChar);
    assert.ok(m.capped.includes("dungeons"));
  }],
  ["below 60 at week start: no boss points, even after reaching 60", () => {
    const m = member(snap(59, null), snap(60, { "9001": 4, "9002": 4 }));
    assert.equal(m.parts.dungeons + m.parts.raids, 0);
    assert.equal(m.parts.reached60, RULES.reached60);
  }],
  ["no reading at week start (before the feature) scores 0, not the lifetime count", () => {
    const m = member(snap(60, undefined), snap(60, { "9001": 4 }));
    assert.equal(m.parts.dungeons, 0);
  }],
  ["guild total and per-member include the new parts", () => {
    const ids = ["1", "2", "3", "4", "5"];
    const g: TrackedGuild = { id: "g", name: "G", registeredAt: 0, views: [] };
    g.views[7] = { roster: ids, characters: Object.fromEntries(ids.map((id) => [id, snap(60, {})])) };
    g.views[10] = { roster: ids, characters: Object.fromEntries(ids.map((id) => [id, snap(60, { "9002": 1 })])) };
    const row = scoreGuild(g, 1, 10, 0, () => false);
    assert.equal(row.parts.raids, 5 * RULES.raidBoss);
    assert.equal(row.total, 5 * RULES.raidBoss);
    assert.equal(row.perMember, RULES.raidBoss);
  }],
];

let failed = 0;
for (const [name, fn] of checks) {
  try {
    fn();
    console.log(`ok    ${name}`);
  } catch (e) {
    failed++;
    console.log(`FAIL  ${name}\n      ${e instanceof Error ? e.message : e}`);
  }
}
console.log(`\n${checks.length - failed}/${checks.length} passed`);
process.exit(failed ? 1 : 0);
