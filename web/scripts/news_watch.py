"""Lists official WoW: Forever announcements not seen before, for the news drafts (lib/news.ts).

Reads only public pages and feeds, once per run:
  - Blizzard News, World of Warcraft list: articles with "forever" in the address
  - The Blizzard staff post feeds of the US, EU and KR forums: topics in a WoW: Forever category,
    or with Forever (포에버) in the title. One entry per topic, however many staff replies it has.

Prints the new items as JSON. Nothing is drafted or published here; the scheduled news task reads this
list, picks what matters for guilds and ranks, and leaves drafts for the owner to approve.

  python3 scripts/news_watch.py            new items since the last --mark, as JSON
  python3 scripts/news_watch.py --mark ID  record items as handled (repeatable, or "all")
  python3 scripts/news_watch.py --seed     record everything listed now as seen, print nothing

State lives in .news-watch/seen.json next to this repo's web/ folder (not committed).
"""
import argparse
import html
import json
import re
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STATE = ROOT / ".news-watch" / "seen.json"
UA = "Mozilla/5.0 (compatible; GuildMarchNewsWatch/1.0)"
FOREVER = re.compile(r"forever|포에버", re.I)

NEWS_LIST = "https://news.blizzard.com/en-us/feed/world-of-warcraft"
FORUMS = {
    "us": "https://us.forums.blizzard.com/en/wow",
    "eu": "https://eu.forums.blizzard.com/en/wow",
    "kr": "https://kr.forums.blizzard.com/ko/wow",
}


def get(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8", "replace")


def news_items():
    s = get(NEWS_LIST)
    out = {}
    for aid, slug in re.findall(r"/en-us/article/(\d+)/([a-z0-9-]+)", s):
        if "forever" not in slug or f"news:{aid}" in out:
            continue
        out[f"news:{aid}"] = {
            "id": f"news:{aid}",
            "source": "Blizzard News",
            "title": slug.replace("-", " "),
            "url": f"https://news.blizzard.com/en-us/article/{aid}/{slug}",
        }
    return list(out.values())


class Categories:
    """A forum category's slug and its parent's, fetched once per run."""

    def __init__(self):
        self.cache = {}

    def forever(self, base: str, cid: int) -> bool:
        key = (base, cid)
        if key not in self.cache:
            try:
                c = json.loads(get(f"{base}/c/{cid}/show.json"))["category"]
                slugs = [c.get("slug", "")]
                if c.get("parent_category_id"):
                    p = json.loads(get(f"{base}/c/{c['parent_category_id']}/show.json"))["category"]
                    slugs.append(p.get("slug", ""))
                self.cache[key] = any("forever" in x for x in slugs)
            except Exception:
                self.cache[key] = False
        return self.cache[key]


def forum_items(seen: set):
    cats = Categories()
    out = {}
    for region, base in FORUMS.items():
        try:
            s = get(f"{base}/groups/blizzard-tracker/posts.rss")
        except Exception as e:
            print(f"warning: {region} feed: {e}", file=sys.stderr)
            continue
        for item in re.findall(r"<item>(.*?)</item>", s, re.S):
            title = html.unescape(re.search(r"<title>(.*?)</title>", item, re.S).group(1)).strip()
            link = re.search(r"<link>(.*?)</link>", item, re.S).group(1).strip()
            date = (re.search(r"<pubDate>(.*?)</pubDate>", item) or [None, ""])[1]
            m = re.search(r"/t/[^/]+/(\d+)", link)
            if not m:
                continue
            key = f"{region}:{m.group(1)}"
            if key in out or key in seen:
                continue
            topic_url = re.sub(r"/\d+$", "", link)
            match = bool(FOREVER.search(title))
            if not match:
                # Staff replies in unrelated threads are common; only look up the category when needed
                try:
                    t = json.loads(get(f"{topic_url}.json"))
                    match = cats.forever(base, t["category_id"])
                    time.sleep(0.5)
                except Exception:
                    match = False
            if match:
                out[key] = {"id": key, "source": f"{region.upper()} forums", "title": title, "url": topic_url, "date": date}
            else:
                # Not Forever: remember it so its category isn't fetched again
                seen.add(key)
    return list(out.values())


def load():
    try:
        return set(json.loads(STATE.read_text()))
    except Exception:
        return set()


def save(seen: set):
    STATE.parent.mkdir(exist_ok=True)
    STATE.write_text(json.dumps(sorted(seen), indent=0))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--mark", action="append", default=[])
    ap.add_argument("--seed", action="store_true")
    a = ap.parse_args()
    seen = load()
    before = set(seen)
    items = [x for x in news_items() if x["id"] not in seen] + forum_items(seen)
    if a.seed:
        seen.update(x["id"] for x in items)
    elif a.mark:
        ids = {x["id"] for x in items} if "all" in a.mark else set(a.mark)
        seen.update(ids)
    else:
        print(json.dumps(items, ensure_ascii=False, indent=1))
    if seen != before:
        save(seen)


if __name__ == "__main__":
    main()
