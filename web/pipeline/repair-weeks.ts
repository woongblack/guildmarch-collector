// One-off repair (2026-12-04) for weeks 1 and 2, which closed with every guild at zero.
// Collection stopped after 2026-11-24 (Actions billing limit) and next ran on 2026-12-03. That run
// deleted snapshots older than 14 days, week 1's first day among them, and then closed week 1 with no
// start; week 2 had no run on its first day (11-26) at all. Both weeks were frozen as zeros.
//
// This puts the deleted snapshots back from the 11-24 dump, reopens weeks 1 and 2, and scores again
// with the fixed engine (week 2 now starts from the last run before its first day, 11-24), which
// closes them again and replays their territory march. The open week is rescored as on any run.
//
//   OLD_DATABASE_URL=<restored 11-24 dump> DATABASE_URL=<target> node pipeline/repair-weeks.ts
// Never prints either URL. Run it against a copy first (.github/workflows/repair-weeks.yml, mode test).
import postgres from "postgres";
import { compute } from "./compute.ts";
import { connect } from "./db.ts";
import { weekStart } from "./time.ts";

const oldUrl = process.env.OLD_DATABASE_URL;
if (!oldUrl) throw new Error("Set OLD_DATABASE_URL first.");
const old = postgres(oldUrl, { max: 2, onnotice: () => {} });
const sql = connect();

async function summary(label: string) {
  const rows = await sql`
    select w.region, w.number, w.status, count(gw.*)::int as guilds,
      count(*) filter (where gw.status = 'ranked')::int as ranked,
      coalesce(sum(gw.active), 0)::int as active,
      coalesce(sum(gw.levels + gw.reached60 + gw.achievements + gw.honor), 0)::int as points,
      (select count(*) from territory_week t where t.week_id = w.id)::int as maps
    from week w left join guild_week gw on gw.week_id = w.id
    group by w.id order by w.region, w.number`;
  console.log(`\n${label}`);
  console.table(rows);
}

try {
  await summary("Before");

  // 1. Snapshots of the runs before week 3 that the target no longer has
  const runs = (await sql`select id from collection_run where started_at < ${new Date(weekStart(2))}`).map((r) => r.id);
  const chars = new Set((await sql`select id from character`).map((r) => String(r.id)));
  const have = new Set((await sql`select run_id, character_id from character_snapshot where run_id = any(${runs}::bigint[])`)
    .map((r) => `${r.run_id}:${r.character_id}`));
  const back = (await old`select run_id, character_id, fetched_at, http_status, level, honorable_kills, last_login_at
    from character_snapshot where run_id = any(${runs}::bigint[])`)
    .filter((r) => chars.has(String(r.character_id)) && !have.has(`${r.run_id}:${r.character_id}`));
  for (let i = 0; i < back.length; i += 5000) {
    await sql`insert into character_snapshot ${sql(back.slice(i, i + 5000))} on conflict do nothing`;
  }
  console.log(`\nsnapshots put back: ${back.length} (runs before week 3: ${runs.length})`);

  // 2. Reopen weeks 1 and 2; scoring rewrites their rows, and the march runs again for each
  const reopened = await sql`update week set status = 'open', closed_at = null where number in (1, 2) returning id`;
  await sql`delete from territory_week where week_id = any(${reopened.map((r) => r.id)}::bigint[])`;
  console.log(`weeks reopened: ${reopened.length}`);

  // 3. Score as the daily run does: weeks 1 and 2 close again, the open week is rescored
  await compute(sql);
  await summary("After");
} finally {
  await old.end();
  await sql.end();
}
