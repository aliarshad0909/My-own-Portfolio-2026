import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SOURCING_CATALOG_STATS } from "@/lib/sourcing-catalog-meta";

type AreaCard = {
  id: string;
  icon: IconName;
  badge: string;
  title: string;
  summary: string;
  detail: string;
  href: string;
  cta: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

const STUDIO_AREAS: AreaCard[] = [
  {
    id: "product-sourcing",
    icon: "globe",
    badge: "BBA · Supply Chain",
    title: "Product Sourcing",
    summary: "Compare suppliers, check samples, and understand landed cost before ordering.",
    detail: `${SOURCING_CATALOG_STATS.totalUniqueProducts.toLocaleString()} OEM reference models`,
    href: "/services/product-sourcing",
    cta: "Explore sourcing",
    secondaryHref: "/services/product-sourcing/catalog",
    secondaryLabel: "Search Catalogue",
  },
  {
    id: "software-automation",
    icon: "code",
    badge: "Next.js · n8n · AI",
    title: "Software & AI Automation",
    summary: "Replace manual steps with web apps, integrations, and carefully scoped AI.",
    detail: "Try PipelineOS and StockFlow live",
    href: "/services/web-development",
    cta: "Explore software",
    secondaryHref: "/services/n8n-automation",
    secondaryLabel: "n8n & Agents",
  },
  {
    id: "creative-production",
    icon: "clapperboard",
    badge: "Video · Motion · Brand",
    title: "Creative Production",
    summary: "Video edits, motion graphics, and visual systems made for the channel they serve.",
    detail: "Portfolio edits and studio demos",
    href: "/services/creative-production",
    cta: "View creative work",
    secondaryHref: "/services/branding",
    secondaryLabel: "Brand & Social",
  },
  {
    id: "gpu-compute",
    icon: "layers",
    badge: "Single host · Quote first",
    title: "GPU & Linux Compute",
    summary: "Workstation time for Blender rendering, Linux testing, and bounded batch jobs.",
    detail: "Capacity confirmed before each quote",
    href: "/services/gpu-compute",
    cta: "Explore compute",
    secondaryHref: "/tools/gpu-quote-estimator",
    secondaryLabel: "Scope Workload",
  },
  {
    id: "creator-library",
    icon: "play",
    badge: "Free resources",
    title: "Creator Resource Library",
    summary: "Browse editing and 3D assets with their source and license clearly shown.",
    detail: "Studio originals and curated packs are marked",
    href: "/creator-library",
    cta: "Browse resources",
  },
];

const PRIMARY_AREAS = STUDIO_AREAS.slice(0, 3);
const SPECIALTY_AREAS = STUDIO_AREAS.slice(3);

/**
 * Three primary service paths, with compute and downloads kept easy to find
 * without competing with the main commercial offers.
 */
export function ServiceShowcaseHome() {
  return (
    <section className="section section--tight" id="service-funnels" aria-labelledby="home-funnels-title">
      <div className="container">
        <div className="section-head section-head--row">
          <div>
            <p className="eyebrow eyebrow--plain">Choose a starting point</p>
            <h2 className="section-title" id="home-funnels-title">
              What do you need help with?
            </h2>
          </div>
        </div>

        <div className="funnel-grid">
          {PRIMARY_AREAS.map((card) => (
            <article key={card.id} className="panel funnel-card">
              <div className="funnel-card__top">
                <span className="badge badge--demo">{card.badge}</span>
              </div>

              <div className="funnel-card__head">
                <Icon name={card.icon} size={22} className="svc-card__icon" />
                <h3 className="card-title">{card.title}</h3>
              </div>

              <p className="funnel-card__summary">{card.summary}</p>
              <p className="fine-print funnel-card__proof">{card.detail}</p>

              <div className="funnel-card__actions">
                <Link href={card.href} prefetch={false} className="btn btn--secondary btn--sm">
                  <span>{card.cta}</span>
                  <Icon name="arrow-right" size={14} className="btn__icon" />
                </Link>
                {card.secondaryHref && card.secondaryLabel ? (
                  <Link href={card.secondaryHref} prefetch={false} className="arrow-link">
                    <span>{card.secondaryLabel}</span>
                    <Icon name="arrow-up-right" size={14} />
                  </Link>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        <nav className="home-specialty" aria-label="Specialist options">
          <p className="fine-print">Looking for something more specific?</p>
          <ul>
            {SPECIALTY_AREAS.map((card) => (
              <li key={card.id}>
                <Link href={card.href} prefetch={false} className="home-specialty__link">
                  <span>
                    <strong>{card.title}</strong>
                    <small>{card.summary}</small>
                  </span>
                  <Icon name="arrow-right" size={15} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="funnel-directory-foot">
          <Link href="/services" prefetch={false} className="text-link">
            Need a broader overview? View all services →
          </Link>
        </div>
      </div>
    </section>
  );
}
