import type { ReactNode } from "react";
import LangLayout, { generateMetadata as langMeta } from "../[lang]/layout";

const en = { params: Promise.resolve({ lang: "en" }) };

export const generateMetadata = () => langMeta(en);

// The bare address serves the English site itself rather than forwarding to /en/. Google takes the
// site name ("Guild March" instead of the domain) from the WebSite data on the domain's home page,
// and a redirect left it nothing to read there.
export default function RootLayout({ children }: { children: ReactNode }) {
  return <LangLayout {...en}>{children}</LangLayout>;
}
