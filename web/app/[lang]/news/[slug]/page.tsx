import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { SiteShell } from "@/components/SiteShell";
import { lastRun, population } from "@/lib/data";
import { isLang, locales, t, type Lang } from "@/lib/i18n";
import { news, newsBySlug, newsImage, type News } from "@/lib/news";
import { isoDate, pageMeta, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return news.map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const x = newsBySlug(slug);
  if (!isLang(lang) || !x) return {};
  const text = x.text[lang];
  return pageMeta(lang, `/news/${slug}/`, `${text.metaTitle ?? text.title} · ${t(lang).siteName}`, text.summary, {
    article: { published: x.date, modified: x.updated },
    image: newsImage(slug)?.og,
  });
}

// The current figure a post asks for, from the last update; null on mock data
function statLine(x: News, lang: Lang) {
  const run = lastRun();
  const groups = population();
  if (x.stat !== "level60" || !run || !groups.length) return null;
  const n = groups.reduce((s, g) => s + g.characters, 0);
  const at60 = groups.reduce((s, g) => s + g.levels[6], 0);
  if (!n) return null;
  const p = (at60 / n) * 100;
  const share = `${p < 10 ? p.toFixed(1) : Math.round(p)}%`;
  const date = new Intl.DateTimeFormat(locales[lang].intl, { year: "numeric", month: "long", day: "numeric", timeZone: locales[lang].zone }).format(new Date(run));
  return t(lang).news.level60(date, share, at60.toLocaleString(locales[lang].intl));
}

export default async function NewsPost({ params }: Props) {
  const { lang, slug } = await params;
  const x = newsBySlug(slug);
  if (!isLang(lang) || !x) notFound();
  const d = t(lang).news;
  const text = x.text[lang];
  const url = `${SITE_URL}/${lang}/news/${slug}/`;
  const fmt = new Intl.DateTimeFormat(locales[lang].intl, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  const stat = statLine(x, lang);
  const img = newsImage(slug);
  const ld = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: text.title,
    description: text.summary,
    inLanguage: locales[lang].hreflang,
    datePublished: isoDate(x.date),
    dateModified: isoDate(x.updated ?? x.date),
    image: `${SITE_URL}${img?.og ?? `/og/default-${lang}.jpg`}`,
    mainEntityOfPage: url,
    author: { "@id": `${SITE_URL}/#org` },
    publisher: { "@id": `${SITE_URL}/#org` },
    ...(x.source ? { isBasedOn: x.source.url } : {}),
  };

  return (
    <SiteShell lang={lang} path={`/news/${slug}/`} scene="clocktower-square" breadcrumb={text.title}>
      <JsonLd data={ld} />
      <main className="page page-narrow insight-page">
        <div className="page-head">
          <p className="page-kicker">
            <Link href={`/${lang}/news/`}>{d.title}</Link> · {d.kinds[x.kind]} · <time dateTime={x.date}>{d.published(fmt.format(new Date(x.date)))}</time>
            {x.updated && <> · <time dateTime={x.updated}>{d.updated(fmt.format(new Date(x.updated)))}</time></>}
          </p>
          <h1>{text.title}</h1>
          <p className="page-lead">{text.summary}</p>
        </div>
        {img && <img className="news-image" src={img.page} alt="" width={1600} height={900} />}
        <article className="questlog guide">
          <div className="questlog-binding" aria-hidden="true" />
          <div className="questlog-page">
            <section>
              <h2 id="what">{d.what}</h2>
              {text.what.map((p) => <p key={p} className="answer-text">{p}</p>)}
            </section>
            <section>
              <h2 id="impact">{d.impact}</h2>
              {text.impact.map((p) => <p key={p} className="answer-text">{p}</p>)}
              {stat && <p className="answer-text">{stat}</p>}
            </section>
            {x.source && (
              <section className="insight-method">
                <p className="insight-source">{d.source}: <a href={x.source.url} rel="noopener" target="_blank">{x.source.name}</a></p>
              </section>
            )}
          </div>
        </article>
      </main>
    </SiteShell>
  );
}
