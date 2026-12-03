"""Turns a generated picture into a news post's images.

  python3 scripts/news_image.py SOURCE.png SLUG

Writes, under public/:
  images/news/{slug}.webp   1600 x 900, shown on the post and in the news list
  og/news/{slug}.jpg        1200 x 630 link preview, no text (one for every language)
and keeps the original as image-sources/news/{slug}.png. Both are centre crops of the source.
Run from web/.
"""
import shutil
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent


def cover(im: Image.Image, w: int, h: int) -> Image.Image:
    scale = max(w / im.width, h / im.height)
    r = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    x, y = (r.width - w) // 2, (r.height - h) // 2
    return r.crop((x, y, x + w, y + h))


def main():
    src, slug = Path(sys.argv[1]), sys.argv[2]
    im = Image.open(src).convert("RGB")
    for rel in ("public/images/news", "public/og/news", "image-sources/news"):
        (ROOT / rel).mkdir(parents=True, exist_ok=True)
    cover(im, 1600, 900).save(ROOT / f"public/images/news/{slug}.webp", "WEBP", quality=80, method=6)
    cover(im, 1200, 630).save(ROOT / f"public/og/news/{slug}.jpg", "JPEG", quality=85, optimize=True, progressive=True)
    shutil.copyfile(src, ROOT / f"image-sources/news/{slug}.png")
    print(f"public/images/news/{slug}.webp, public/og/news/{slug}.jpg")


if __name__ == "__main__":
    main()
