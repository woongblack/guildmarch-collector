import { tierSlugs } from "@/lib/league";

// One of the nine guild tier emblems (R-20); tier 1 is the lowest.
// Lazy by default: the home page renders a few hundred of these in rank tables and hidden tabs, and
// React preloads every non-lazy image, which crowded out the page's main image. Pass eager only for
// an emblem at the top of its page.
export function TierIcon({ tier, label, size = 64, eager = false }: { tier: number; label: string; size?: 64 | 128; eager?: boolean }) {
  return (
    <img
      className="tier-icon"
      src={`/images/tiers/${tierSlugs[tier - 1]}-${size}.webp`}
      alt={label}
      title={label}
      width={size}
      height={size}
      loading={eager ? undefined : "lazy"}
      decoding="async"
    />
  );
}
