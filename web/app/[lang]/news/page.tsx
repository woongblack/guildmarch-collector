import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHead, SiteShell } from "@/components/SiteShell";
import { isLang, locales, t } from "@/lib/i18n";
import { latestNews, newsImage } from "@/lib/news";
import { pageMeta } from "@/lib/site";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const d = t(lang);
  return pageMeta(lang, "/news/", `${d.meta.pageTitles.news} · ${d.siteName}`, d.news.meta);
}

// Every news post, newest first, with its date up front so the page shows how recent it is
export default async function NewsList({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = t(lang).news;
  const fmt = new Intl.DateTimeFormat(locales[lang].intl, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  return (
    <SiteShell lang={lang} path="/news/" scene="clocktower-square">
      <main className="page page-narrow">
        <PageHead title={d.title} lead={d.lead} />
        {latestNews().map((x) => (
          <article key={x.slug} className="frame insight-card">
            {newsImage(x.slug) && <Link href={`/${lang}/news/${x.slug}/`} tabIndex={-1} aria-hidden="true"><img className="news-thumb" src={newsImage(x.slug)!.page} alt="" width={1600} height={900} loading="lazy" /></Link>}
            <p className="page-kicker">{d.kinds[x.kind]} · <time dateTime={x.date}>{d.published(fmt.format(new Date(x.date)))}</time></p>
            <h2><Link href={`/${lang}/news/${x.slug}/`}>{x.text[lang].title}</Link></h2>
            <p>{x.text[lang].summary}</p>
            <p><Link className="link-quiet" href={`/${lang}/news/${x.slug}/`}>{d.read} →</Link></p>
          </article>
        ))}
      </main>
    </SiteShell>
  );
}
