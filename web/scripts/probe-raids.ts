// Checks what the Forever API says about raids and dungeons, for deciding raid scoring (raids open
// 2026-12-09). For each guild given: its activity feed, then the raid and dungeon records and the
// "Dungeons & Raids" statistics of up to five level-60 members. Read-only; touches no database.
// Prints statuses, counts and instance/boss names only: no character names, and never the keys.
//   BLIZZARD_CLIENT_ID=… BLIZZARD_CLIENT_SECRET=… node scripts/probe-raids.ts kr "War Song" "둠스데이"
import { findGuild, token } from "../server/blizzard.ts";
import { REGIONS, type Region } from "../server/types.ts";

const [region, ...names] = process.argv.slice(2);
if (!REGIONS.includes(region as Region) || !names.length) {
  console.error(`usage: node scripts/probe-raids.ts <${REGIONS.join("|")}> "guild name" ...`);
  process.exit(1);
}
const { BLIZZARD_CLIENT_ID, BLIZZARD_CLIENT_SECRET } = process.env;
if (!BLIZZARD_CLIENT_ID || !BLIZZARD_CLIENT_SECRET) {
  console.error("Set BLIZZARD_CLIENT_ID and BLIZZARD_CLIENT_SECRET first.");
  process.exit(1);
}

const tok = await token({ BLIZZARD_CLIENT_ID, BLIZZARD_CLIENT_SECRET });
console.log("token: ok");
// English names: without a locale, names come back as an object of every language
const ns = `namespace=profile-forever-${region}&locale=en_US`;
async function get(path: string): Promise<{ status: number; body: any }> {
  const res = await fetch(`https://${region}.api.blizzard.com${path}?${ns}`, { headers: { Authorization: `Bearer ${tok}` } });
  return { status: res.status, body: res.ok ? await res.json() : null };
}
const seg = (s: string) => encodeURIComponent(s.toLowerCase());
const day = (t?: number) => (t ? new Date(t).toISOString().slice(0, 10) : "-");
const count = (xs: string[]) => Object.entries(xs.reduce<Record<string, number>>((m, x) => ((m[x] = (m[x] ?? 0) + 1), m), {}));

// One raid or dungeon summary: instance, mode, bosses killed of total, kills, last kill
function encounters(body: any) {
  const lines: string[] = [];
  for (const exp of body?.expansions ?? []) {
    for (const inst of exp.instances ?? []) {
      for (const mode of inst.modes ?? []) {
        const bosses = mode.progress?.encounters ?? [];
        const kills = bosses.reduce((n: number, b: any) => n + (b.completed_count ?? 0), 0);
        const last = Math.max(0, ...bosses.map((b: any) => b.last_kill_timestamp ?? 0));
        lines.push(`${exp.expansion?.name ?? "?"} / ${inst.instance?.name ?? "?"} [${mode.difficulty?.type ?? "?"}] ${mode.progress?.completed_count ?? 0}/${mode.progress?.total_count ?? 0} bosses, ${kills} kills, last ${day(last)}`);
      }
    }
  }
  return lines;
}

// Every "Dungeons & Raids" counter seen, by statistic ID (for the scoring's instance list)
const seen = new Map<number, { name: string; sub: string; members: number; total: number }>();
let honorMatch = 0, honorChecked = 0;

for (const name of names) {
  const r = await findGuild(tok, region as Region, name);
  if (!("found" in r)) {
    console.log(`\n[${region}] ${name}: not found (${r.notFound.join(", ")})`);
    continue;
  }
  const slug = r.found.slug;
  console.log(`\n=== [${region}] ${r.found.name}: ${r.found.members} members`);

  const act = await get(`/data/wow/guild/${seg(slug)}/activity`);
  const items: any[] = act.body?.activities ?? [];
  console.log(`guild/activity: ${act.status}, ${items.length} entries, keys ${Object.keys(act.body ?? {}).join(",")}`);
  console.log(`  types: ${count(items.map((a) => a.activity?.type ?? Object.keys(a).filter((k) => k !== "timestamp").join("+"))).map(([k, n]) => `${k} ${n}`).join(", ") || "-"}`);
  for (const a of items.filter((x) => x.encounter_completed || /ENCOUNTER/i.test(x.activity?.type ?? "")).slice(0, 5)) {
    console.log(`  encounter: ${a.encounter_completed?.encounter?.name ?? "?"} [${a.encounter_completed?.mode?.type ?? "?"}] ${day(a.timestamp)}`);
  }

  const roster = await get(`/data/wow/guild/${seg(slug)}/roster`);
  const sixty = (roster.body?.members ?? []).map((m: any) => m.character).filter((c: any) => c?.level === 60).slice(0, 10);
  console.log(`roster: ${roster.status}, level 60 sampled: ${sixty.length}`);
  for (const [i, c] of sixty.entries()) {
    const base = `/profile/wow/character/${seg(c.slug)}/`;
    const [raids, dungeons, stats, pvp] = await Promise.all([get(`${base}encounters/raids`), get(`${base}encounters/dungeons`), get(`${base}achievements/statistics`), get(`${base}pvp-summary`)]);
    const allCats: any[] = stats.body?.categories ?? [];
    for (const cat of allCats.filter((x) => x.name === "Dungeons & Raids")) {
      for (const [sub, list] of [[cat.name, cat.statistics ?? []], ...(cat.sub_categories ?? []).map((x: any) => [x.name, x.statistics ?? []])] as [string, any[]][]) {
        for (const st of list) {
          const e = seen.get(st.id) ?? { name: st.name, sub, members: 0, total: 0 };
          e.members++;
          e.total += st.quantity ?? 0;
          seen.set(st.id, e);
        }
      }
    }
    // Could the statistics replace the PvP summary call? Same lifetime honorable kills somewhere?
    const hk = allCats.find((x) => x.name === "Kills")?.sub_categories?.find((x: any) => x.name === "Honorable Kills")?.statistics ?? [];
    if (pvp.body) {
      honorChecked++;
      const match = hk.filter((st: any) => st.quantity === pvp.body.honorable_kills).map((st: any) => `${st.id} ${st.name}`);
      if (match.length) honorMatch++;
      if (i === 0) console.log(`    honor: pvp-summary ${pvp.body.honorable_kills}; statistics ${hk.map((st: any) => `${st.id} ${st.name}=${st.quantity}`).join("; ") || "-"}`);
    }
    console.log(`  member ${i + 1}: raids ${raids.status}, dungeons ${dungeons.status}, statistics ${stats.status}`);
    // What the bodies hold, by key and count only: the "character" field carries the name, so it is never printed
    if (i === 0) {
      const shape = (b: any) => Object.keys(b ?? {}).filter((k) => k !== "_links").map((k) => (Array.isArray(b[k]) ? `${k}[${b[k].length}]` : k)).join(", ") || "empty";
      console.log(`    shape raids: ${shape(raids.body)}`);
      console.log(`    shape dungeons: ${shape(dungeons.body)}`);
      console.log(`    shape statistics: ${shape(stats.body)}`);
      const cats: any[] = stats.body?.categories ?? [];
      for (const c of cats) console.log(`    statistics category ${c.name ?? "?"}: ${(c.statistics ?? []).length} counters; sub ${(c.sub_categories ?? []).map((x: any) => `${x.name ?? "?"}(${(x.statistics ?? []).length})`).join(", ") || "-"}`);
    }
    for (const l of encounters(raids.body)) console.log(`    raid    ${l}`);
    for (const l of encounters(dungeons.body).slice(0, 4)) console.log(`    dungeon ${l}`);
    const cats: any[] = stats.body?.categories ?? [];
    const dr = cats.filter((x) => /dungeon|raid|던전|공격대/i.test(x.name ?? ""));
    for (const cat of dr) {
      const all = [...(cat.statistics ?? []), ...(cat.sub_categories ?? []).flatMap((s: any) => s.statistics ?? [])];
      console.log(`    stats "${cat.name}": ${all.length} counters, e.g. ${all.slice(0, 8).map((s: any) => `${s.name}=${s.quantity}`).join("; ")}`);
    }
  }
}

console.log(`\n=== "Dungeons & Raids" counters seen (id, part, members with it, sum of counts, name)`);
for (const [id, e] of [...seen].sort((a, b) => a[0] - b[0])) console.log(`${id}\t${e.sub}\t${e.members}\t${e.total}\t${e.name}`);
console.log(`\nhonor: statistics held the PvP summary's honorable kills for ${honorMatch} of ${honorChecked} members`);

// Instance list with levels, from the game data journal (static namespace)
for (const sns of [`static-forever-${region}`, `static-classic-${region}`]) {
  const res = await fetch(`https://${region}.api.blizzard.com/data/wow/journal-instance/index?namespace=${sns}&locale=en_US`, { headers: { Authorization: `Bearer ${tok}` } });
  console.log(`\n=== journal-instance index (${sns}): ${res.status}`);
  if (!res.ok) continue;
  const list: any[] = (await res.json()).instances ?? [];
  for (const it of list) {
    const d = await fetch(`https://${region}.api.blizzard.com/data/wow/journal-instance/${it.id}?namespace=${sns}&locale=en_US`, { headers: { Authorization: `Bearer ${tok}` } });
    const b: any = d.ok ? await d.json() : null;
    console.log(`${it.id}\t${b?.category?.type ?? d.status}\tmin ${b?.minimum_level ?? "-"}\t${(b?.modes ?? []).map((m: any) => `${m.mode?.type}/${m.players ?? "?"}`).join(",") || "-"}\t${b?.encounters?.length ?? 0} bosses\t${it.name}`);
  }
  break;
}
