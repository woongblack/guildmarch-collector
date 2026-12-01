import type { Lang } from "@/lib/i18n";
import { NextClose } from "./NextClose";

// "Nothing yet" before week one closes: the folded map with its banner, then the message,
// and, given a language, the time left until the next weekly close
export function EmptyState({ text, lang }: { text: string; lang?: Lang }) {
  return (
    <div className="empty-state">
      <img src="/images/pages/before-week-one-128.webp" srcSet="/images/pages/before-week-one-256.webp 2x" alt="" width={96} height={96} />
      <p>{text}</p>
      {lang && <NextClose lang={lang} />}
    </div>
  );
}
