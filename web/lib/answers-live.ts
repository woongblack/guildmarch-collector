// Numbers for the answers people search for most (faction ratio and imbalance, player count, level 60
// and leveling, honorable kills, guild size), from the last update's population counts and rosters,
// so the first lines answer with the current figures. The rest of each
// answer is in lib/answers-extra.ts. Null before there's real data, and the page then shows the
// text alone.
import { guildSizes, lastRun, population, type Region } from "@/lib/data";
import { locales, t, type Lang } from "@/lib/i18n";
import { POP_MIN } from "@/lib/population-link";
import type { PopulationGroup } from "@/lib/site-data";

export const liveSlugs = new Set(["horde-alliance-ratio", "player-count", "leveling-speed", "pvp-honor-kills", "guild-size"]);

// title: the search result title with the current figure, for the answers whose searches want a number.
// Guild counts here are the guilds whose roster was read at the update, which can be a few fewer
// than all registered guilds (the guild search title): new ones wait for their first read, and a
// renamed or disbanded guild isn't found
type Live = { summary: string; section: { h: string; p: string[] }; asOf: string; title?: string };

// Same rounding as the population page: one decimal under 10%, whole numbers above
const pct = (n: number, of: number) => {
  const p = of ? (n / of) * 100 : 0;
  return `${p < 10 ? p.toFixed(1) : Math.round(p)}%`;
};
const sum = (gs: PopulationGroup[], f: (g: PopulationGroup) => number) => gs.reduce((n, g) => n + f(g), 0);
// Value at a fraction of a sorted list: 0.5 the median (the upper one of an even count), 0.9 the top tenth
const at = (sorted: number[], q: number) => sorted[Math.min(sorted.length - 1, Math.floor(q * sorted.length))];
const sideName: Record<Lang, Record<"horde" | "alliance", string>> = {
  ko: { horde: "호드", alliance: "얼라이언스" },
  en: { horde: "Horde", alliance: "Alliance" },
  "zh-tw": { horde: "部落", alliance: "聯盟" },
};
// The population page's level bands: under 10, 10-19 ... 50-59, 60
const bandNames: Record<Lang, string[]> = {
  ko: ["10레벨 미만", "10레벨대", "20레벨대", "30레벨대", "40레벨대", "50레벨대", "60레벨"],
  en: ["under level 10", "levels 10-19", "levels 20-29", "levels 30-39", "levels 40-49", "levels 50-59", "level 60"],
  "zh-tw": ["未滿 10 級", "10 多級", "20 多級", "30 多級", "40 多級", "50 多級", "60 級"],
};

export function liveAnswer(slug: string, lang: Lang): Live | null {
  const run = lastRun();
  const all = population();
  if (!liveSlugs.has(slug) || !run || !all.length) return null;
  const dict = t(lang);
  const p = dict.population;
  const num = (n: number) => n.toLocaleString(locales[lang].intl);
  const date = new Intl.DateTimeFormat(locales[lang].intl, { year: "numeric", month: "long", day: "numeric", timeZone: locales[lang].zone }).format(new Date(run));
  const asOf = new Date(run).toISOString();
  // Month and day for search titles, where the year only takes room
  const day = new Intl.DateTimeFormat(locales[lang].intl, { month: lang === "en" ? "short" : "long", day: "numeric", timeZone: locales[lang].zone }).format(new Date(run));

  if (slug === "horde-alliance-ratio") {
    // Groups too small for their own page swing with one guild, so they're left out here too
    const groups = all.filter((g) => g.characters >= POP_MIN).sort((a, b) => b.horde / b.characters - a.horde / a.characters);
    if (!groups.length) return null;
    const n = sum(groups, (g) => g.characters);
    const horde = sum(groups, (g) => g.horde);
    const where = (g: PopulationGroup) => p.boardWhere(p.regionNames[g.region], dict.join.rulesets[g.ruleset]);
    const H = pct(horde, n), A = pct(n - horde, n);
    // The most lopsided group, either way, and the most even one
    const lean = (g: PopulationGroup) => Math.abs(g.horde / g.characters - 0.5);
    const most = groups.reduce((a, b) => (lean(b) > lean(a) ? b : a));
    const even = groups.reduce((a, b) => (lean(b) < lean(a) ? b : a));
    const side = most.horde * 2 >= most.characters ? "horde" : "alliance";
    const mostShare = pct(side === "horde" ? most.horde : most.characters - most.horde, most.characters);
    const s = sideName[lang][side];
    const spread = groups.length > 1;
    const rows = groups.map((g) => ({ where: where(g), h: pct(g.horde, g.characters), a: pct(g.characters - g.horde, g.characters), n: num(g.characters) }));
    const text = {
      ko: {
        summary: `${date} 기준 Guild March 등록 길드 캐릭터 ${num(n)}명 가운데 호드 길드가 ${H}, 얼라이언스 길드가 ${A}입니다.${spread ? ` 인구 불균형이 가장 큰 곳은 ${where(most)}로 ${s}가 ${mostShare}이고, 가장 고른 곳은 ${where(even)}(호드 ${pct(even.horde, even.characters)})입니다.` : ""} 서버 전체가 아니라 등록 길드 표본이라 실제 비율과 다를 수 있습니다.`,
        title: `와우 포에버 호드 얼라 비율: 호드 ${H}, 얼라이언스 ${A} (${day} 기준)`,
        h: "지역·서버별 호드와 얼라이언스 비율은?",
        row: (r: (typeof rows)[number]) => `${r.where}: 호드 ${r.h}, 얼라이언스 ${r.a} (캐릭터 ${r.n}명)`,
      },
      en: {
        summary: `As of ${date}, ${H} of the ${num(n)} characters in guilds registered on Guild March are in Horde guilds and ${A} in Alliance guilds.${spread ? ` The biggest imbalance is on ${where(most)}, where ${s} is ${mostShare}; the most even is ${where(even)} (Horde ${pct(even.horde, even.characters)}).` : ""} It's a sample of registered guilds, not whole realms, so the real ratio can differ.`,
        title: `WoW Forever Horde vs Alliance ratio: ${H} Horde, ${A} Alliance (${day})`,
        h: "What is the Horde vs Alliance ratio in each region and realm type?",
        row: (r: (typeof rows)[number]) => `${r.where}: Horde ${r.h}, Alliance ${r.a} (${r.n} characters)`,
      },
      "zh-tw": {
        summary: `截至 ${date}，Guild March 已登記公會的 ${num(n)} 名角色中，部落公會佔 ${H}，聯盟公會佔 ${A}。${spread ? `人口最不平衡的是${where(most)}，${s}佔 ${mostShare}；最平均的是${where(even)}（部落 ${pct(even.horde, even.characters)}）。` : ""}這是已登記公會的樣本，不是整個伺服器，實際比例可能不同。`,
        title: `WoW: Forever 部落與聯盟比例：部落 ${H}、聯盟 ${A}（${day}）`,
        h: "各地區與伺服器的部落與聯盟比例是多少？",
        row: (r: (typeof rows)[number]) => `${r.where}：部落 ${r.h}，聯盟 ${r.a}（角色 ${r.n} 名）`,
      },
    }[lang];
    return { summary: text.summary, section: { h: text.h, p: rows.map(text.row) }, asOf, title: text.title };
  }

  if (slug === "leveling-speed") {
    // Every group counts toward the totals; the rows leave out groups too small for their own page
    const n = sum(all, (g) => g.characters);
    const at60 = sum(all, (g) => g.levels[6]);
    const over50 = sum(all, (g) => g.levels[5] + g.levels[6]);
    const bands = all[0].levels.map((_, i) => sum(all, (g) => g.levels[i]));
    const top = bands.indexOf(Math.max(...bands));
    const groups = all.filter((g) => g.characters >= POP_MIN).sort((a, b) => b.levels[6] / b.characters - a.levels[6] / a.characters);
    const where = (g: PopulationGroup) => p.boardWhere(p.regionNames[g.region], dict.join.rulesets[g.ruleset]);
    const rows = groups.map((g) => ({ where: where(g), p60: pct(g.levels[6], g.characters), p50: pct(g.levels[5] + g.levels[6], g.characters), median: g.levelMedian, n: num(g.characters) }));
    type Row = (typeof rows)[number];
    const band = bandNames[lang][top], bandShare = pct(bands[top], n);
    const text = {
      ko: {
        summary: `${date} 기준 Guild March 등록 길드 캐릭터 ${num(n)}명 가운데 60레벨은 ${num(at60)}명(${pct(at60, n)})이고, 50레벨 이상은 ${pct(over50, n)}입니다. 가장 많은 레벨대는 ${band}(${bandShare})입니다. 11월 17~20일 측정에서 50레벨대 캐릭터는 3일에 중앙값 4~5레벨을 올렸습니다.`,
        h: "지역·서버별 60레벨 비율은?",
        row: (r: Row) => `${r.where}: 60레벨 ${r.p60}, 50레벨 이상 ${r.p50}, 레벨 중앙값 ${r.median} (캐릭터 ${r.n}명)`,
      },
      en: {
        summary: `As of ${date}, ${num(at60)} of the ${num(n)} characters in guilds registered on Guild March are level 60 (${pct(at60, n)}), and ${pct(over50, n)} are level 50 or higher. The most common band is ${band} (${bandShare}). Measured from November 17 to 20, characters in their 50s gained a median of 4 to 5 levels in 3 days.`,
        h: "What share is level 60 in each region and realm type?",
        row: (r: Row) => `${r.where}: ${r.p60} at level 60, ${r.p50} at 50 or higher, median level ${r.median} (${r.n} characters)`,
      },
      "zh-tw": {
        summary: `截至 ${date}，Guild March 已登記公會的 ${num(n)} 名角色中，60 級有 ${num(at60)} 名（${pct(at60, n)}），50 級以上佔 ${pct(over50, n)}。人數最多的等級帶是${band}（${bandShare}）。11 月 17 日到 20 日的測量中，50 多級的角色 3 天內升級的中位數是 4 到 5 級。`,
        h: "各地區與伺服器的 60 級比例是多少？",
        row: (r: Row) => `${r.where}：60 級 ${r.p60}，50 級以上 ${r.p50}，等級中位數 ${r.median}（角色 ${r.n} 名）`,
      },
    }[lang];
    return { summary: text.summary, section: { h: text.h, p: rows.map(text.row) }, asOf };
  }

  if (slug === "pvp-honor-kills") {
    // Honorable kills are on the public profile from level 10, so the shares are of characters read
    const groups = all.filter((g) => g.characters >= POP_MIN && g.honorRead > 0)
      .sort((a, b) => (a.ruleset === b.ruleset ? b.honor100 / b.honorRead - a.honor100 / a.honorRead : a.ruleset === "pvp" ? -1 : 1));
    if (!groups.length) return null;
    const pvp = all.filter((g) => g.ruleset === "pvp"), normal = all.filter((g) => g.ruleset === "normal");
    const pvpRead = sum(pvp, (g) => g.honorRead), pvp100 = sum(pvp, (g) => g.honor100);
    const normalRead = sum(normal, (g) => g.honorRead), normal100 = sum(normal, (g) => g.honor100);
    if (!pvpRead) return null;
    const top = all.reduce((a, b) => (b.honorMax > a.honorMax ? b : a));
    const where = (g: PopulationGroup) => p.boardWhere(p.regionNames[g.region], dict.join.rulesets[g.ruleset]);
    const rows = groups.map((g) => ({ where: where(g), median: num(g.honorMedian), p100: pct(g.honor100, g.honorRead), max: num(g.honorMax), n: num(g.honorRead) }));
    type Row = (typeof rows)[number];
    const text = {
      ko: {
        summary: `${date} 기준 Guild March 등록 길드 캐릭터 가운데 누적 명예 킬이 100회를 넘은 캐릭터는 PvP 서버 ${pct(pvp100, pvpRead)}(${num(pvp100)}명)${normalRead ? `, 일반 서버 ${pct(normal100, normalRead)}` : ""}입니다. 가장 많이 쌓은 캐릭터는 ${where(top)}의 ${num(top.honorMax)}킬입니다. 명예 킬은 10레벨 이상 캐릭터의 공개 프로필에서 읽습니다.`,
        h: "지역·서버별 명예 킬은?",
        row: (r: Row) => `${r.where}: 중앙값 ${r.median}킬, 100킬 이상 ${r.p100}, 최다 ${r.max}킬 (캐릭터 ${r.n}명)`,
      },
      en: {
        summary: `As of ${date}, ${pct(pvp100, pvpRead)} of characters on PvP realms in guilds registered on Guild March (${num(pvp100)}) have more than 100 honorable kills${normalRead ? `, against ${pct(normal100, normalRead)} on Normal realms` : ""}. The most is ${num(top.honorMax)} kills, on ${where(top)}. Honorable kills are read from the public profiles of characters level 10 and up.`,
        h: "How many honorable kills are there in each region and realm type?",
        row: (r: Row) => `${r.where}: median ${r.median} kills, ${r.p100} over 100, most ${r.max} (${r.n} characters)`,
      },
      "zh-tw": {
        summary: `截至 ${date}，Guild March 已登記公會的角色中，累計榮譽擊殺超過 100 次的角色在 PvP 伺服器佔 ${pct(pvp100, pvpRead)}（${num(pvp100)} 名）${normalRead ? `，一般伺服器佔 ${pct(normal100, normalRead)}` : ""}。最多的角色在${where(top)}，共 ${num(top.honorMax)} 次。榮譽擊殺讀取自 10 級以上角色的公開資料。`,
        h: "各地區與伺服器的榮譽擊殺有多少？",
        row: (r: Row) => `${r.where}：中位數 ${r.median} 次，超過 100 次 ${r.p100}，最多 ${r.max} 次（角色 ${r.n} 名）`,
      },
    }[lang];
    return { summary: text.summary, section: { h: text.h, p: rows.map(text.row) }, asOf };
  }

  if (slug === "guild-size") {
    const sizes = guildSizes();
    if (!sizes.length) return null;
    const every = sizes.flatMap((x) => x.members).sort((a, b) => a - b);
    const counted = sizes.filter((x) => x.leagues);
    const lg = counted.length ? { small: counted.reduce((n, x) => n + x.leagues!.small, 0), medium: counted.reduce((n, x) => n + x.leagues!.medium, 0), large: counted.reduce((n, x) => n + x.leagues!.large, 0) } : null;
    const rows = [...sizes].sort((a, b) => b.members.length - a.members.length)
      .map((x) => ({ name: p.regionNames[x.region], g: num(x.members.length), med: num(at(x.members, 0.5)), p90: num(at(x.members, 0.9)), max: num(x.members.at(-1)!) }));
    type Row = (typeof rows)[number];
    const text = {
      ko: {
        summary: `블리자드가 정한 길드 인원 상한은 캐릭터 1,000명입니다. ${date} 기준 Guild March가 명단을 읽은 등록 길드 ${num(every.length)}곳의 명단 인원은 중앙값 ${num(at(every, 0.5))}명이고, 가장 큰 길드는 ${num(every.at(-1)!)}명입니다. 부캐와 10레벨 미만 캐릭터도 한 명으로 셉니다.${lg ? ` 지난주 순위에 오른 길드는 소 리그 ${num(lg.small)}곳, 중 리그 ${num(lg.medium)}곳, 대 리그 ${num(lg.large)}곳입니다.` : ""}`,
        h: "지역별 길드 크기는?",
        row: (r: Row) => `${r.name}: 길드 ${r.g}곳, 명단 중앙값 ${r.med}명, 상위 10% ${r.p90}명 이상, 가장 큰 길드 ${r.max}명`,
      },
      en: {
        summary: `Blizzard caps a guild at 1,000 characters. As of ${date}, the ${num(every.length)} registered guilds whose rosters Guild March read have a median of ${num(at(every, 0.5))} characters on their rosters, and the largest has ${num(every.at(-1)!)}. Alts and characters under level 10 count too.${lg ? ` Last week ${num(lg.small)} guilds were ranked in the small league, ${num(lg.medium)} in the medium league and ${num(lg.large)} in the large league.` : ""}`,
        h: "How big are guilds in each region?",
        row: (r: Row) => `${r.name}: ${r.g} guilds, median roster ${r.med}, top 10% at ${r.p90} or more, largest ${r.max}`,
      },
      "zh-tw": {
        summary: `暴雪規定的公會上限是 1,000 名角色。截至 ${date}，Guild March 讀取名單的 ${num(every.length)} 個已登記公會，名單人數中位數是 ${num(at(every, 0.5))} 名，最大的公會有 ${num(every.at(-1)!)} 名。分身與未滿 10 級的角色也各算一名。${lg ? `上週上榜的公會中，小型組 ${num(lg.small)} 個，中型組 ${num(lg.medium)} 個，大型組 ${num(lg.large)} 個。` : ""}`,
        h: "各地區的公會規模是多少？",
        row: (r: Row) => `${r.name}：公會 ${r.g} 個，名單中位數 ${r.med} 名，前 10% 為 ${r.p90} 名以上，最大 ${r.max} 名`,
      },
    }[lang];
    return { summary: text.summary, section: { h: text.h, p: rows.map(text.row) }, asOf };
  }

  // player-count: every group counts toward the totals, small ones included
  const n = sum(all, (g) => g.characters);
  const guilds = sum(all, (g) => g.guilds);
  const at60 = sum(all, (g) => g.levels[6]);
  const regions = [...new Set(all.map((g) => g.region))]
    .map((region: Region) => {
      const gs = all.filter((g) => g.region === region);
      return { name: p.regionNames[region], n: sum(gs, (g) => g.characters), g: sum(gs, (g) => g.guilds), at60: pct(sum(gs, (g) => g.levels[6]), sum(gs, (g) => g.characters)) };
    })
    .sort((a, b) => b.n - a.n);
  type Row = (typeof regions)[number];
  const text = {
    ko: {
      summary: `블리자드는 WoW 포에버의 서버별 인구수를 공개하지 않아 정확한 전체 인구수는 알 수 없습니다. Guild March가 ${date}에 명단을 읽은 등록 길드 ${num(guilds)}곳의 캐릭터는 ${num(n)}명이고, 그중 60레벨은 ${num(at60)}명입니다. 길드가 없는 캐릭터와 등록하지 않은 길드는 빠지므로 전체 인구의 일부입니다.`,
      title: `와우 포에버 인구수: 길드 캐릭터 ${num(n)}명 (${day} 기준)`,
      h: "지역별로는 몇 명인가요?",
      row: (r: Row) => `${r.name}: 캐릭터 ${num(r.n)}명(길드 ${num(r.g)}곳), 60레벨 ${r.at60}`,
    },
    en: {
      summary: `Blizzard doesn't publish population numbers for WoW: Forever realms, so the exact total isn't known. On ${date}, Guild March counted ${num(n)} characters in the ${num(guilds)} registered guilds whose rosters it read, ${num(at60)} of them at level 60. Characters without a guild and guilds that aren't registered are left out, so this is part of the population.`,
      title: `How many people play WoW: Forever? ${num(n)} characters counted (${day})`,
      h: "How many characters are there in each region?",
      row: (r: Row) => `${r.name}: ${num(r.n)} characters in ${num(r.g)} guilds, ${r.at60} at level 60`,
    },
    "zh-tw": {
      summary: `暴雪沒有公布 WoW: Forever 各伺服器的人口數，所以無法得知確切的總人數。Guild March 在 ${date} 讀取名單的 ${num(guilds)} 個已登記公會共有 ${num(n)} 名角色，其中 60 級 ${num(at60)} 名。沒有公會的角色與未登記的公會不計入，所以這只是人口的一部分。`,
      title: `WoW: Forever 有多少玩家？已統計 ${num(n)} 名角色（${day}）`,
      h: "各地區有多少角色？",
      row: (r: Row) => `${r.name}：角色 ${num(r.n)} 名（公會 ${num(r.g)} 個），60 級 ${r.at60}`,
    },
  }[lang];
  return { summary: text.summary, section: { h: text.h, p: regions.map(text.row) }, asOf, title: text.title };
}
