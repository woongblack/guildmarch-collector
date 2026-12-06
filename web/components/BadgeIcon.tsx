// Square badge art. Lazy unless eager, for the same reason as TierIcon
export function BadgeIcon({ id, label, size, eager = false }: { id: string; label: string; size: 64 | 320; eager?: boolean }) {
  return (
    <img
      className="badge-icon"
      src={`/images/badges/badge-${id}-${size}.webp`}
      alt={label}
      title={label}
      width={size}
      height={size}
      loading={eager ? undefined : "lazy"}
      decoding="async"
    />
  );
}
