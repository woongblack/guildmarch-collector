import Landing, { generateMetadata as langMeta } from "../[lang]/page";

// The English home page, word for word. Its canonical and hreflang set point at /en/, so search
// engines list /en/ and read this copy only as the domain's home page.
const en = { params: Promise.resolve({ lang: "en" }) };

export const generateMetadata = () => langMeta(en);

export default function Root() {
  return <Landing {...en} />;
}
