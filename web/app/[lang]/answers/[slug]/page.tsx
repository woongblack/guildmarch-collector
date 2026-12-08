import { existsSync } from "node:fs";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { SiteShell } from "@/components/SiteShell";
import { isLang, locales, t, type Lang } from "@/lib/i18n";
import { answerBySlug, answers, categoryOf } from "@/lib/answers";
import { liveAnswer } from "@/lib/answers-live";
import { anchor } from "@/lib/anchor";
import { insightBySlug } from "@/lib/insights";
import { isoDate, pageMeta, pageName, SITE_URL } from "@/lib/site";

// Answers about how ranks work, where a link to the ranks themselves helps most
const RANK_QUESTIONS = new Set(["how-ranking-works", "small-guild-chance", "raise-weekly-score", "pvp-vs-normal-realms"]);

type Props = { params: Promise<{ lang: string; slug: string }> };

// The answer's preview image (scripts/make_images.py), or the language's default until it's made
const imageOf = (lang: string, slug: string) => {
  const own = `/og/${lang}/answers/${slug}.jpg`;
  return existsSync(`${process.cwd()}/public${own}`) ? own : `/og/default-${lang}.jpg`;
};

// A related link's text: a data report or badge by its own name, other pages by the menu name
function relatedName(lang: Lang, p: string) {
  const report = p.match(/^\/insights\/([^/]+)\/$/);
  if (report) return insightBySlug(report[1])?.text[lang].title ?? pageName(lang, p);
  const badge = p.match(/^\/badges\/([^/]+)\/$/);
  if (badge) return `${t(lang).badges[badge[1] as keyof ReturnType<typeof t>["badges"]] ?? badge[1]} · ${pageName(lang, "/badges/")}`;
  return pageName(lang, p);
}

export const dynamicParams = false;

export function generateStaticParams() {
  return answers.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const a = answerBySlug(slug);
  if (!isLang(lang) || !a) return {};
  const x = a.text[lang];
  const live = liveAnswer(slug, lang);
  // The search result title can carry the current figure; the heading and structured data keep x.title
  return pageMeta(lang, `/answers/${slug}/`, `${live?.title ?? x.metaTitle ?? x.title} · ${t(lang).siteName}`, live?.summary ?? x.metaDescription ?? x.summary, { image: imageOf(lang, slug) });
}

// The answer comes first in a short paragraph, so search and answer engines can quote it whole
export default async function AnswerPage({ params }: Props) {
  const { lang, slug } = await params;
  const a = answerBySlug(slug);
  if (!isLang(lang) || !a) notFound();
  const dict = t(lang);
  const d = dict.answers;
  // Answers with figures (faction ratio, player count) open with the last update's numbers
  const live = liveAnswer(slug, lang);
  const x = live ? { ...a.text[lang], summary: live.summary, sections: [live.section, ...a.text[lang].sections] } : a.text[lang];
  // Section ids from the English headings, in the same order
  const liveEn = liveAnswer(slug, "en");
  const ids = (liveEn ? [liveEn.section, ...a.text.en.sections] : a.text.en.sections).map((s, i) => anchor(s.h) || `section-${i + 1}`);
  const modified = live?.asOf ?? a.updated;
  const url = `${SITE_URL}/${lang}/answers/${slug}/`;
  const updated = new Intl.DateTimeFormat(locales[lang].intl, { year: "numeric", month: "long", day: "numeric", timeZone: live ? locales[lang].zone : "UTC" }).format(new Date(modified));

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: x.title,
        description: x.summary,
        inLanguage: locales[lang].hreflang,
        datePublished: isoDate(a.updated),
        dateModified: isoDate(modified),
        mainEntityOfPage: url,
        image: `${SITE_URL}${imageOf(lang, slug)}`,
        author: { "@id": `${SITE_URL}/#org` },
        publisher: { "@id": `${SITE_URL}/#org` },
      },
      // The page is a question and its answer, with each section a follow-up question (R-48)
      {
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: x.title, acceptedAnswer: { "@type": "Answer", text: x.summary } },
          ...x.sections.map((s) => ({ "@type": "Question", name: s.h, acceptedAnswer: { "@type": "Answer", text: s.p.join(" ") } })),
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: dict.siteName, item: `${SITE_URL}/${lang}/` },
          { "@type": "ListItem", position: 2, name: d.title, item: `${SITE_URL}/${lang}/answers/` },
          { "@type": "ListItem", position: 3, name: x.title, item: url },
        ],
      },
    ],
  };

  return (
    <SiteShell lang={lang} path={`/answers/${slug}/`} scene="crossroads-waystone" breadcrumb={false}>
      <JsonLd data={ld} />
      <main className="page page-narrow">
        <div className="page-head honor-head">
          <p className="page-kicker"><Link href={`/${lang}/answers/`}>{d.title}</Link> · {d.categories[categoryOf(slug)]}</p>
          <img className="honor-image honor-small" src={`/images/glossary/cat-${categoryOf(slug)}-128.webp`} alt="" width={64} height={64} />
          <h1>{x.title}</h1>
          <p className="page-lead">{x.summary}</p>
          <p className="answer-date"><time dateTime={modified}>{d.updated(updated)}</time></p>
          {/* People searching "guild ranks" land here; the ranks themselves are one click away */}
          {RANK_QUESTIONS.has(slug) && <p className="answer-cta"><Link className="btn" href={`/${lang}/`}>{d.seeRanks}</Link></p>}
        </div>
        <article className="questlog guide">
          <div className="questlog-binding" aria-hidden="true" />
          <div className="questlog-page">
            {x.sections.map((s, i) => (
              <section key={s.h}>
                <h2 id={ids[i] ?? `section-${i + 1}`}>{s.h}</h2>
                {s.p.map((p) => <p key={p} className="answer-text">{p}</p>)}
              </section>
            ))}
            <h2 id="related">{d.related}</h2>
            <ul className="answer-links">
              {a.related.map((p) => <li key={p}><Link href={`/${lang}${p}`}>{relatedName(lang, p)}</Link></li>)}
              {answers.filter((o) => o.slug !== slug).map((o) => (
                <li key={o.slug}><Link href={`/${lang}/answers/${o.slug}/`}>{o.text[lang].title}</Link></li>
              ))}
            </ul>
          </div>
        </article>
      </main>
    </SiteShell>
  );
}
