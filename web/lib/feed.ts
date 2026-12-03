// Full-text RSS per language: the news posts, the answers, the data reports and the weekly reports that carry the
// owner's notes, the pages whose text is written rather than tables. Naver Search Advisor takes it as
// a content feed beside the sitemap and comes back to it on its own schedule. The ranks and guild
// pages stay out: they change with every update and the sitemap already lists them.
// Dates are the content's own (last edit, or the update the numbers came from), never the build time,
// so a rebuild doesn't mark every item as new.
import { answers } from "@/lib/answers";
import { liveAnswer } from "@/lib/answers-live";
import { insights } from "@/lib/insights";
import { news } from "@/lib/news";
import { isSample, type Region } from "@/lib/data";
import { reportList, reportNotes } from "@/lib/report";
import { locales, t, type Lang } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import { FIRST_WEEK } from "../server/types.ts";

type Item = { title: string; link: string; date: string; summary: string; html: string };

const WEEK = 7 * 86_400_000;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const cdata = (s: string) => `<![CDATA[${s.replace(/]]>/g, "]]]]><![CDATA[>")}]]>`;
const paras = (ps: string[]) => ps.map((p) => `<p>${esc(p)}</p>`).join("");
const sections = (ss: { h: string; p: string[] }[]) => ss.map((s) => `<h2>${esc(s.h)}</h2>${paras(s.p)}`).join("");

function items(lang: Lang): Item[] {
  const d = t(lang);
  const base = `${SITE_URL}/${lang}`;

  const answerItems = answers.map((a) => {
    const live = isSample() ? null : liveAnswer(a.slug, lang);
    const x = a.text[lang];
    const summary = live?.summary ?? x.summary;
    return {
      title: x.title,
      link: `${base}/answers/${a.slug}/`,
      date: live?.asOf ?? a.updated,
      summary,
      html: paras([summary]) + sections(live ? [live.section, ...x.sections] : x.sections),
    };
  });

  const insightItems = insights.map((r) => {
    const x = r.text[lang];
    const table = (tb?: { head: string[]; rows: string[][] }) =>
      tb ? `<table><tr>${tb.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr>${tb.rows.map((row) => `<tr>${row.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table>` : "";
    return {
      title: x.title,
      link: `${base}/insights/${r.slug}/`,
      date: r.updated ?? r.date,
      summary: x.description,
      html: paras([x.lead]) + x.sections.map((s) => `<h2>${esc(s.h)}</h2>${paras(s.p)}${table(s.table)}`).join("") + paras(x.close) + `<h2>${esc(d.insights.method)}</h2>${paras(x.method)}`,
    };
  });

  const newsItems = news.map((n) => {
    const x = n.text[lang];
    const source = n.source ? `<p>${esc(d.news.source)}: <a href="${esc(n.source.url)}">${esc(n.source.name)}</a></p>` : "";
    return {
      title: x.title,
      link: `${base}/news/${n.slug}/`,
      date: n.updated ?? n.date,
      summary: x.summary,
      html: paras([x.summary]) + sections([{ h: d.news.what, p: x.what }, { h: d.news.impact, p: x.impact }]) + source,
    };
  });

  // Weekly reports are indexed only with the owner's notes; the same ones go in the feed
  const reportItems = isSample() ? [] : reportList().flatMap(({ week, region }) => {
    const notes = reportNotes(week, region, lang);
    if (!notes.length) return [];
    const where = d.join.regions[region as Region];
    return [{
      title: d.reports.reportTitle(week, where),
      link: `${base}/reports/${week}/${region}/`,
      date: new Date(FIRST_WEEK + week * WEEK).toISOString(),
      summary: d.reports.reportMeta(week, where),
      html: paras(notes),
    }];
  });

  return [...newsItems, ...answerItems, ...insightItems, ...reportItems].sort((a, b) => b.date.localeCompare(a.date));
}

export function rss(lang: Lang) {
  const d = t(lang);
  const list = items(lang);
  const self = `${SITE_URL}/${lang}/rss.xml`;
  const rfc = (iso: string) => new Date(iso).toUTCString();
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
<channel>
<title>${esc(d.siteName)}</title>
<link>${SITE_URL}/${lang}/</link>
<description>${esc(d.meta.home)}</description>
<language>${locales[lang].hreflang}</language>
${list.length ? `<lastBuildDate>${rfc(list[0].date)}</lastBuildDate>\n` : ""}<atom:link href="${self}" rel="self" type="application/rss+xml"/>
${list.map((i) => `<item>
<title>${esc(i.title)}</title>
<link>${i.link}</link>
<guid isPermaLink="true">${i.link}</guid>
<pubDate>${rfc(i.date)}</pubDate>
<description>${esc(i.summary)}</description>
<content:encoded>${cdata(i.html)}</content:encoded>
</item>`).join("\n")}
</channel>
</rss>
`;
}
