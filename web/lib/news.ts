// News (P2, owner's decision 2026-12-03): short write-ups of Blizzard's official WoW: Forever
// announcements that matter for guilds and ranks, and changes to the site. Each post says what
// changes in our own words, links the official source, and adds what it means for Guild March
// ranks; it never copies the announcement. Posts go up only after the owner has read them.
import { existsSync } from "node:fs";
import type { Lang } from "./i18n.ts";

type Text = { title: string; metaTitle?: string; summary: string; what: string[]; impact: string[] };
export type News = {
  slug: string;
  // Posting date (YYYY-MM-DD) and the date of the last change to the text
  date: string;
  updated?: string;
  kind: "blizzard" | "site";
  source?: { name: string; url: string };
  // A current figure from the last update, shown under the impact section
  stat?: "level60";
  text: Record<Lang, Text>;
};

export const news: News[] = [
  {
    slug: "raids-open-december-9",
    date: "2026-12-03",
    kind: "blizzard",
    source: {
      name: "Blizzard News: World of Warcraft: Forever Raid Overview",
      url: "https://news.blizzard.com/en-us/article/24303009/world-of-warcraft-forever-raid-overviewlocations-raid-sizes-and-attunement",
    },
    stat: "level60",
    text: {
      ko: {
        title: "와우 포에버 레이드 12월 9일 오픈: 하이잘 정상, 오닉시아의 둥지, Barrow Deeps",
        metaTitle: "와우 포에버 레이드 12/9: 하이잘·오닉시아·Barrow Deeps",
        summary: "블리자드가 12월 9일 와우 포에버에 60레벨 레이드 세 곳을 연다고 공지했습니다. 10인 Barrow Deeps, 20인 하이잘 정상, 40인 오닉시아의 둥지입니다. Guild March는 레이드가 열린 뒤 던전·레이드 기록을 주간 점수에 넣을 계획입니다.",
        what: [
          "12월 9일 60레벨 레이드 세 곳이 열립니다. Barrow Deeps는 10인(우두머리 8), 하이잘 정상(Hyjal Summit)은 20인(우두머리 13), 오닉시아의 둥지는 40인입니다. 지역별 오픈 시각은 공지에 나오지 않았습니다.",
          "오닉시아의 둥지는 공격대원 모두 Drakefire Amulet을 가지고 있어야 들어갈 수 있습니다. 착용할 필요는 없습니다. 목걸이는 진영별 조율 퀘스트로 얻고, 퀘스트는 검은바위 나락과 검은바위 첨탑 상층을 거칩니다. 나머지 두 레이드는 조율 조건이 공지에 없습니다.",
          "블리자드는 세 레이드 모두 매주 초기화할 계획이라고 밝혔습니다.",
        ],
        impact: [
          "던전과 레이드 기록은 지금 주간 점수에 들어가지 않습니다. 레이드가 열린 뒤 넣을 계획이고, 계산 방식이 정해지면 규칙 안내와 이 소식란에 먼저 알립니다.",
          "레이드 전까지는 60레벨 달성이 가장 큰 점수입니다. 60레벨에 닿으면 캐릭터당 한 번 10점을 받고, 레벨 점수는 캐릭터당 주 20점까지입니다. 순위는 활동 인원당 점수라서, 레이드를 앞두고 60을 찍는 길드원의 비율이 높을수록 이번 주와 다음 주 순위에 유리합니다.",
        ],
      },
      en: {
        title: "WoW: Forever raids open December 9: Hyjal Summit, Onyxia's Lair and Barrow Deeps",
        metaTitle: "WoW: Forever raids Dec 9: Hyjal, Onyxia, Barrow Deeps",
        summary: "Blizzard has announced three level 60 raids for WoW: Forever on December 9: the 10-player Barrow Deeps, the 20-player Hyjal Summit and the 40-player Onyxia's Lair. Guild March plans to add dungeon and raid progress to the weekly score after they open.",
        what: [
          "Three level 60 raids open on December 9. The Barrow Deeps is 10 players (8 bosses), Hyjal Summit 20 players (13 bosses) and Onyxia's Lair 40 players. The announcement gives no opening time per region.",
          "Every raider needs the Drakefire Amulet to enter Onyxia's Lair, though it doesn't have to be equipped. It comes from a faction attunement questline that runs through Blackrock Depths and Upper Blackrock Spire. No attunement is listed for the other two raids.",
          "Blizzard says all three raids are planned to reset weekly.",
        ],
        impact: [
          "Dungeon and raid progress isn't part of the weekly score yet. It's planned for after the raids open, and the rules page and this news page will say how it's scored before it counts.",
          "Until then, reaching level 60 is the biggest single score: 10 points once per character, while levels give up to 20 points per character a week. Ranks use points per active member, so the larger the share of members reaching 60 before the raids, the better a guild does this week and next.",
        ],
      },
      "zh-tw": {
        title: "WoW: Forever 團隊副本 12 月 9 日開放：Hyjal Summit、奧妮克希亞的巢穴、Barrow Deeps",
        metaTitle: "Forever 團隊副本 12/9：Hyjal、奧妮克希亞、Barrow Deeps",
        summary: "暴雪公告 WoW: Forever 將在 12 月 9 日開放三個 60 級團隊副本：10 人的 Barrow Deeps、20 人的 Hyjal Summit 與 40 人的奧妮克希亞的巢穴。Guild March 計畫在副本開放後，把地城與團隊副本紀錄加入每週分數。",
        what: [
          "12 月 9 日開放三個 60 級團隊副本。Barrow Deeps 為 10 人（8 個首領），Hyjal Summit 為 20 人（13 個首領），奧妮克希亞的巢穴為 40 人。公告沒有寫各地區的開放時間。",
          "進入奧妮克希亞的巢穴時，每位團隊成員都必須持有 Drakefire Amulet，但不需要裝備。項鍊來自各陣營的前置任務，任務會經過黑石深淵與黑石塔上層。另外兩個副本的公告中沒有前置條件。",
          "暴雪表示三個團隊副本都預計每週重置。",
        ],
        impact: [
          "地城與團隊副本紀錄目前不計入每週分數。預計在副本開放後加入，計分方式決定後，會先在規則說明與本消息頁公告。",
          "在那之前，達到 60 級是最大的一筆分數：每個角色一次 10 分，而等級分數每個角色每週最多 20 分。排名看的是每位活躍成員的平均分數，所以副本開放前升到 60 級的成員比例越高，這週和下週的排名越有利。",
        ],
      },
    },
  },
];

export const newsBySlug = (slug: string) => news.find((x) => x.slug === slug) ?? null;

// A post's picture, made by the news task (scripts/news_image.py): the wide one shown on the page,
// and the 1200 x 630 link preview. Posts without one use the language's default preview.
export function newsImage(slug: string) {
  const page = `/images/news/${slug}.webp`;
  if (!existsSync(`${process.cwd()}/public${page}`)) return null;
  return { page, og: `/og/news/${slug}.jpg` };
}
// Newest first
export const latestNews = () => [...news].sort((a, b) => b.date.localeCompare(a.date));
