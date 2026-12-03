import type { Metadata } from "next";
import Landing, { generateMetadata as langMeta } from "../[lang]/page";

// The English home page, word for word, as a page of its own: canonical to the bare address and
// the x-default of the home page's hreflang set. Pointing its canonical at /en/ made Google treat
// it as a copy of /en/, and the search result kept showing the domain instead of the site name.
const en = { params: Promise.resolve({ lang: "en" }) };

export async function generateMetadata(): Promise<Metadata> {
  const m = await langMeta(en);
  return { ...m, alternates: { ...m.alternates, canonical: "/" }, openGraph: { ...m.openGraph, url: "/" } };
}

export default function Root() {
  return <Landing {...en} />;
}
