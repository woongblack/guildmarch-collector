import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { isLang, t } from "@/lib/i18n";
import { isSample, seasonList } from "@/lib/data";
import { pageMeta } from "@/lib/site";
import { seasonRange } from "@/lib/weeks";

type Props = { params: Promise<{ lang: string }> };

// Season 1 is listed while it is still being played, so its page (and the date it closes) can be found
const listed = () => {
  const done = seasonList();
  return done.length ? done : [{ season: 1, from: 1, to: 4 }];
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const d = t(lang);
  return pageMeta(lang, "/seasons/", `${d.seasons.title} · ${d.siteName}`, d.seasons.meta, { noindex: isSample() || !seasonList().length });
}

// Newest season first
export default async function Seasons({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = t(lang).seasons;
  const seasons = [...listed()].reverse();

  return (
    <SiteShell lang={lang} path="/seasons/" scene="hall-of-banners">
      <main className="page page-narrow">
        <div className="page-head chronicle">
          <h1>{d.title}</h1>
          <p className="chronicle-range">{d.lead}</p>
        </div>
        <ul className="frame week-list">
          {seasons.map((s) => (
            <li key={s.season}>
              <Link href={`/${lang}/seasons/${s.season}/`}>{d.seasonTitle(s.season)}</Link>
              <span>{d.weeksLabel(s.from, s.to)} · {seasonRange(lang, s.from, s.to)}</span>
            </li>
          ))}
        </ul>
        {!seasonList().length && <p className="page-note">{d.pending}</p>}
      </main>
    </SiteShell>
  );
}
