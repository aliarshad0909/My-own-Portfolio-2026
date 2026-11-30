import Link from "next/link";

export type FunnelNavItem = {
  label: string;
  href: string;
};

type Props = {
  label: string;
  items: readonly FunnelNavItem[];
  currentPath: string;
};

/**
 * Compact, scannable in-funnel sub-navigation bar that keeps visitors oriented
 * within a single service funnel without leaking unrelated services or games.
 */
export function FunnelSubnav({ label, items, currentPath }: Props) {
  return (
    <nav className="container subhub-nav" aria-label={label}>
      <div className="location-pill-list">
        {items.map((item) => {
          const isCurrent =
            item.href === currentPath ||
            (item.href !== "/services/product-sourcing" &&
              item.href !== "/services/web-development" &&
              item.href !== "/services/creative-production" &&
              item.href !== "/services/gpu-compute" &&
              currentPath.startsWith(`${item.href}/`));
          return (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              className={`location-pill ${isCurrent ? "location-pill--all" : ""}`.trim()}
              aria-current={isCurrent ? "page" : undefined}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
