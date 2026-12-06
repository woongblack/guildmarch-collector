import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuildFinder } from "@/components/GuildFinder";
import { LiveStrip } from "@/components/Live";
import { RegionLinks } from "@/components/RegionLinks";
import { PageHead, SiteShell } from "@/components/SiteShell";
import { isLang, locales, t } from "@/lib/i18n";
import { pageMeta } from "@/lib/site";
import { guildCards, guildsSample } from "@/lib/data";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const m = t(lang).meta;
  // How many guilds the search covers, in the search result title (the sample build keeps the plain one)
  const title = guildsSample() ? m.pageTitles.guilds : m.guildsTitle(guildCards().length.toLocaleString(locales[lang].intl));
  return pageMeta(lang, "/guilds/", `${title} · ${t(lang).siteName}`, m.guilds);
}

export default async function Guilds({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = t(lang);

  return (
    <SiteShell lang={lang} path="/guilds/" scene="ruined-courtyard-duel">
      <main className="page">
        <PageHead title={d.guilds.title} lead={d.guilds.lead} sample={guildsSample() ? d.site.sample : undefined} />
        <GuildFinder lang={lang} cards={guildCards()} />
        <RegionLinks lang={lang} />
        <LiveStrip lang={lang} />
      </main>
    </SiteShell>
  );
}
