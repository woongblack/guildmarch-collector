"use client";

import { useEffect, useState } from "react";
import { t, type Lang } from "@/lib/i18n";

// Weeks close every Thursday 08:00 Korea time, counted from week one
const WEEK_ONE = Date.parse("2026-11-19T08:00:00+09:00");
const WEEK = 7 * 86_400_000;
// After a close the page stays empty until the new data is deployed; say so for this long
const SETTLING = 12 * 3_600_000;

const tz: Record<Lang, string | undefined> = { ko: "Asia/Seoul", "zh-tw": "Asia/Taipei", en: undefined };
const pad = (n: number) => String(n).padStart(2, "0");

// The next weekly close, or the one that just passed while its results are still on the way
function nextClose(now: number) {
  const k = Math.max(1, Math.ceil((now - SETTLING - WEEK_ONE) / WEEK));
  return WEEK_ONE + k * WEEK;
}

// Ticking countdown to the next weekly close, for pages that wait on a closed week.
// The static page can't know "now", so nothing renders until the browser takes over.
export function NextClose({ lang }: { lang: Lang }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const d = t(lang).war;
  if (now === null) return <p className="next-close" aria-hidden="true" />;

  const at = nextClose(now);
  const when = new Intl.DateTimeFormat(lang, {
    month: "long", day: "numeric", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false,
    timeZone: tz[lang], timeZoneName: tz[lang] ? undefined : "short",
  }).format(at);

  if (at <= now) return <p className="next-close"><strong className="countdown">{d.closing}</strong></p>;
  const s = Math.floor((at - now) / 1000);
  return (
    <p className="next-close">
      <span>{d.nextClose}</span>
      <strong className="countdown" role="timer">{d.nextCloseTime(Math.floor(s / 86400), pad(Math.floor((s % 86400) / 3600)), pad(Math.floor((s % 3600) / 60)), pad(s % 60))}</strong>
      <small>{when}</small>
    </p>
  );
}
