// /llms.txt: a plain-text map of the site for AI assistants (llmstxt.org). Built with the site at
// every update (Monday and Thursday), so the date, guild count and week, and the lists of reports,
// answers and news stay current; it used to be a hand-edited file that fell weeks behind.
import { answers } from "@/lib/answers";
import { guildCards, guildsSample, lastRun, rankView, shownRegions } from "@/lib/data";
import { langs, type Lang } from "@/lib/i18n";
import { insights } from "@/lib/insights";
import { latestNews } from "@/lib/news";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

// Fixed facts about the site; the dated ones are added in GET
const about = [
    "- What it does: weekly scores, league ranks, tiers, badges and a territory map for registered WoW: Forever guilds",
    "- Who it's for: WoW: Forever guilds and players in four regions (Korea, Taiwan, Americas, Europe) on PvP and Normal realms",
    "- Adding a guild: region, ruleset, faction and guild name. No login, free, and you don't have to be the guild master. Scoring starts on the Thursday after registering",
    "- Data update: twice a week, Thursday (the weekly close) and Monday (mid-week standings) at 08:00 Korea time (23:00 UTC the day before), rosters and member profiles are read from the Battle.net API, ranks are worked out again and the site is rebuilt. Characters still logged in show up after they log out",
    "- Weekly reset: a week closes and the next one starts on Thursday at 08:00 Korea time (Wednesday 23:00 UTC), the same moment in every region. Week one started on November 19, 2026",
    "- Score: 1 point per level gained (up to 20 per character a week), 10 for reaching level 60 (once per character), 5 per achievement (no cap) and 1 per 10 honorable kills (up to 10 per character a week). From week 4 (starting December 10, 2026), characters already level 60 when the week starts also get 2 points per last-boss kill in a level-60 dungeon (Blackrock Depths, Lower and Upper Blackrock Spire, Dire Maul, Scholomance, Stratholme and Shaper's Terrace; up to 10 per character a week) and 1 point per raid boss kill",
    "- Who counts: members on the guild roster at level 10 or higher when the week starts. Active members are those who log in at least once that week",
    "- Leagues: 5 to 19 active members play in the small league, 20 to 49 in the medium league, 50 or more in the large league. Fewer than 5 isn't ranked that week. A region's PvP and Normal realm guilds share the same leagues",
    "- Rank: within a league, total points divided by active members (score per member), highest first; ties share a rank",
    "- Tiers: when a week closes, each ranked guild gets one of nine tiers from its position in the league, (rank − 0.5) ÷ guilds. Top 5% Overlord, 12% Castellan, 22% Banner Captain, 34% Breaker II, 46% Breaker I, 58% Vanguard II, 70% Vanguard I, 85% Banner Bearer II, every other ranked guild Banner Bearer I. A league winner gets at least Castellan. The cut-offs are a draft",
    "- Badges: first, second and third in the league, top three three weeks running, biggest climb (at least 2 places), first time ranked, and top level, achievement and honor points per member",
    "- Territory map: one per region and ruleset, 1,994 cells in 37 regions. When a week closes, ranked guilds march by their tier to claim and take land; a guild holding more than half of a region is its lord. A season is four weeks, then the map is cleared. The first season closes on December 17, 2026, at 08:00 Korea time",
    "- Guild pages (/{lang}/guild/{region}/{id}/): this week's rank and score breakdown, a short written summary (roster, league position, level spread against the region and ruleset, where the points came from), members by level, the guilds next to it in its league, each member's points, the week-by-week record, and a share card for recruiting posts",
    "- Discord weekly results: a guild can paste a channel webhook on its guild page; after each week closes the site posts that guild's rank, tier and badges to the channel. Up to 5 channels per guild, no pings",
    "- Live strip: the home page and the guild finder show the guilds people opened in the last 24 hours, and how many people are on the site when there are at least 3",
    "- Data reports: studies of WoW: Forever guild characters from the public API (levels, factions, honor kills, achievements, guild sizes), with totals only and no names. A population page with faction split and level spread is rebuilt at each update, with one page per region and realm type (/{lang}/population/{region}-{ruleset}/, such as /en/population/us-pvp/ or /en/population/eu-pvp/)",
    "- Weekly war reports: after each week closes, a report per region with the week's numbers, the top three of each league, top tiers, the faction comparison and the territory changes",
    "- Privacy: no individual login times are shown; data for characters who leave a tracked roster is deleted within 30 days; anyone can ask for a character or guild to be removed. Page views are counted without cookies and without storing IP addresses (a daily, non-reversible hash), kept 35 days",
];

// Each language's main pages, with a few words on what they hold
const pages: Record<Lang, string[]> = {
  en: [
    "- [Ranks](https://guildmarch.com/en/): this week's guild ranks, last week's champions and how to join",
    "- [Ranks by region](https://guildmarch.com/en/ranks/): ranks, region lords and the faction comparison for each region and ruleset",
    "- [Territory map](https://guildmarch.com/en/map/): the land-grab map for each region and ruleset",
    "- [Find a guild](https://guildmarch.com/en/guilds/): registered guilds by region, ruleset and faction",
    "- [Factions](https://guildmarch.com/en/factions/): Horde vs Alliance among registered guilds",
    "- [Rules](https://guildmarch.com/en/guide/): the full scoring formula, leagues, badges, tiers, data sources and limits",
    "- [Add your guild](https://guildmarch.com/en/register/): register a guild by name",
    "- [Removal request](https://guildmarch.com/en/opt-out/): take a guild or character off the site",
    "- [Q&A](https://guildmarch.com/en/answers/): questions and answers about ranks, scores, leagues and the map",
    "- [Glossary](https://guildmarch.com/en/glossary/): exact meaning and numbers for each term",
    "- [Guild tiers](https://guildmarch.com/en/tiers/): the nine tiers and their cut-offs",
    "- [Badges and titles](https://guildmarch.com/en/badges/): weekly badges and season titles",
    "- [Population](https://guildmarch.com/en/population/): faction split, level spread, honor and activity of registered guilds' characters, updated twice a week",
    "- [Data reports](https://guildmarch.com/en/insights/): studies of WoW: Forever guild characters from public data",
    "- [Weekly war reports](https://guildmarch.com/en/reports/): each closed week per region: top guilds, tiers, factions and territory",
    "- [Past weeks](https://guildmarch.com/en/weeks/): final ranks of every closed week",
    "- [Season results](https://guildmarch.com/en/seasons/): for every finished four-week map season, the guilds that earned its titles, the final land ranking and the season's map",
    "- [Find a character](https://guildmarch.com/en/characters/): look up a character's guild and what it added this week",
    "- [About](https://guildmarch.com/en/about/): who runs the site, data sources and scoring",
    "- [Contact](https://guildmarch.com/en/contact/): how to reach the operator",
    "- [Privacy](https://guildmarch.com/en/privacy/): what is stored and what isn't",
    "- [Terms](https://guildmarch.com/en/terms/): terms of use",
  ],
  ko: [
    "- [순위](https://guildmarch.com/ko/): 이번 주 길드 순위와 지난주 챔피언",
    "- [지역별 순위](https://guildmarch.com/ko/ranks/): 지역·룰셋별 순위, 지역 영주, 진영 비교",
    "- [영토 지도](https://guildmarch.com/ko/map/): 지역·룰셋별 길드 영토 지도",
    "- [길드 찾기](https://guildmarch.com/ko/guilds/): 등록 길드를 지역·룰셋·진영으로 찾기",
    "- [진영 통계](https://guildmarch.com/ko/factions/): 호드와 얼라이언스 주간 비교",
    "- [규칙 안내](https://guildmarch.com/ko/guide/): 점수 산식, 리그와 순위, 배지, 길드 등급, 데이터 출처와 한계",
    "- [길드 등록](https://guildmarch.com/ko/register/): 길드 이름으로 등록",
    "- [제외 요청](https://guildmarch.com/ko/opt-out/): 길드나 캐릭터를 순위에서 빼기",
    "- [질문과 답](https://guildmarch.com/ko/answers/): 순위·점수·리그·영토 지도에 관한 질문과 답",
    "- [용어사전](https://guildmarch.com/ko/glossary/): 용어별 정확한 뜻과 숫자",
    "- [길드 등급](https://guildmarch.com/ko/tiers/): 9개 등급과 기준",
    "- [배지와 칭호](https://guildmarch.com/ko/badges/): 주간 배지와 시즌 칭호",
    "- [WoW 포에버 인구](https://guildmarch.com/ko/population/): 등록 길드 캐릭터의 진영 비율, 레벨 분포, 명예와 접속, 월·목요일 갱신",
    "- [데이터 리포트](https://guildmarch.com/ko/insights/): 공개 데이터로 본 포에버 길드 캐릭터 분석",
    "- [주간 전황 리포트](https://guildmarch.com/ko/reports/): 마감된 주차의 지역별 상위 길드, 등급, 진영, 영토",
    "- [주차별 결과](https://guildmarch.com/ko/weeks/): 마감된 모든 주차의 최종 순위",
    "- [시즌 결산](https://guildmarch.com/ko/seasons/): 끝난 영토 시즌(4주)마다 시즌 칭호를 받은 길드, 마지막 영토 순위, 시즌 지도",
    "- [캐릭터 찾기](https://guildmarch.com/ko/characters/): 캐릭터의 길드와 이번 주 기여 찾기",
    "- [사이트 소개](https://guildmarch.com/ko/about/): 운영자, 데이터 출처, 점수 방식",
    "- [연락처](https://guildmarch.com/ko/contact/): 운영자에게 연락하는 방법",
    "- [개인정보처리방침](https://guildmarch.com/ko/privacy/): 저장하는 것과 저장하지 않는 것",
    "- [이용약관](https://guildmarch.com/ko/terms/): 이용약관",
  ],
  "zh-tw": [
    "- [排名](https://guildmarch.com/zh-tw/): 本週公會排名與上週冠軍",
    "- [各地區排名](https://guildmarch.com/zh-tw/ranks/): 各地區與規則的排名、地區領主、陣營比較",
    "- [領土地圖](https://guildmarch.com/zh-tw/map/): 各地區與規則的公會領土地圖",
    "- [尋找公會](https://guildmarch.com/zh-tw/guilds/): 依地區、規則與陣營尋找已登記公會",
    "- [陣營統計](https://guildmarch.com/zh-tw/factions/): 部落與聯盟每週比較",
    "- [規則說明](https://guildmarch.com/zh-tw/guide/): 計分公式、分組與排名、徽章、公會等級、資料來源與限制",
    "- [登記公會](https://guildmarch.com/zh-tw/register/): 以公會名稱登記",
    "- [移除申請](https://guildmarch.com/zh-tw/opt-out/): 將公會或角色從排名移除",
    "- [問與答](https://guildmarch.com/zh-tw/answers/): 關於排名、分數、分組與領土地圖的問答",
    "- [名詞解釋](https://guildmarch.com/zh-tw/glossary/): 各名詞的確切意思與數字",
    "- [公會等級](https://guildmarch.com/zh-tw/tiers/): 九個等級與門檻",
    "- [徽章與稱號](https://guildmarch.com/zh-tw/badges/): 每週徽章與賽季稱號",
    "- [WoW: Forever 人口](https://guildmarch.com/zh-tw/population/): 已登記公會角色的陣營比例、等級分布、榮譽與上線，週一與週四更新",
    "- [數據報告](https://guildmarch.com/zh-tw/insights/): 以公開資料分析 Forever 公會角色",
    "- [每週戰況報告](https://guildmarch.com/zh-tw/reports/): 每個已結算週的各地區前幾名公會、等級、陣營與領土",
    "- [歷週結果](https://guildmarch.com/zh-tw/weeks/): 每個已結算週的最終排名",
    "- [賽季結算](https://guildmarch.com/zh-tw/seasons/): 每個已結束的領土賽季（四週）獲得稱號的公會、最終領土排名與賽季地圖",
    "- [尋找角色](https://guildmarch.com/zh-tw/characters/): 查詢角色所屬公會與本週貢獻",
    "- [關於本站](https://guildmarch.com/zh-tw/about/): 經營者、資料來源與計分方式",
    "- [聯絡方式](https://guildmarch.com/zh-tw/contact/): 如何聯絡經營者",
    "- [隱私權政策](https://guildmarch.com/zh-tw/privacy/): 保存與不保存的資料",
    "- [使用條款](https://guildmarch.com/zh-tw/terms/): 使用條款",
  ],
};

const heads: Record<Lang, { lang: string; reports: string; answers: string; news: string }> = {
  en: { lang: "English", reports: "Data reports", answers: "Q&A", news: "News" },
  ko: { lang: "한국어", reports: "데이터 리포트", answers: "질문과 답", news: "소식" },
  "zh-tw": { lang: "繁體中文", reports: "數據報告", answers: "問與答", news: "最新消息" },
};

const day = (ms: number) => new Date(ms).toLocaleDateString("en-CA", { timeZone: "Asia/Seoul" });

export function GET() {
  const run = lastRun();
  const view = rankView(shownRegions()[0]);
  const guilds = guildsSample() ? null : guildCards().length;
  const status = [
    `Information as of ${day(run ?? Date.now())}${run ? " (the last data update)" : ""}.`,
    view ? `Week ${view.currentWeek} is in progress${view.championWeek ? `; week ${view.championWeek} is the last closed week` : ""}.` : "",
    guilds ? `${guilds.toLocaleString("en-US")} guilds are registered.` : "",
    "Guild March is a fan site and isn't affiliated with Blizzard Entertainment. All game data comes from the public Blizzard Battle.net API.",
  ].filter(Boolean).join(" ");

  const link = (lang: Lang, path: string, title: string) => `- [${title}](${SITE_URL}/${lang}${path})`;
  const body = (["en", "ko", "zh-tw"] as Lang[]).filter((l) => langs.includes(l)).flatMap((lang) => {
    const h = heads[lang];
    const news = latestNews();
    return [
      `## ${h.lang}`,
      "",
      ...pages[lang],
      "",
      `### ${h.reports}`,
      "",
      ...insights.map((x) => link(lang, `/insights/${x.slug}/`, x.text[lang].title)),
      "",
      `### ${h.answers}`,
      "",
      ...answers.map((a) => link(lang, `/answers/${a.slug}/`, a.text[lang].title)),
      ...(news.length ? ["", `### ${h.news}`, "", ...news.map((x) => link(lang, `/news/${x.slug}/`, `${x.text[lang].title} (${x.date.slice(0, 10)})`))] : []),
      "",
    ];
  });

  const text = [
    "# Guild March",
    "",
    "> Free, unofficial weekly guild rankings for World of Warcraft: Forever. Add a guild by name and the site scores its members' levels, achievements and honorable kills each week, ranks it in a small, medium or large league by score per active member, and gives it a tier and land on a territory map. In Korean, English and Traditional Chinese.",
    "",
    status,
    "",
    "## About",
    "",
    ...about,
    "",
    ...body,
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
