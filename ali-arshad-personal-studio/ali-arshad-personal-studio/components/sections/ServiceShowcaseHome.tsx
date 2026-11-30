import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SOURCING_CATALOG_STATS } from "@/lib/sourcing-catalog-meta";

type AreaCard = {
  id: string;
  num: string;
  icon: IconName;
  badge: string;
  title: string;
  summary: string;
  proof: string;
  href: string;
  cta: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

const STUDIO_AREAS: AreaCard[] = [
  {
    id: "product-sourcing",
    num: "01",
    icon: "globe",
    badge: "BBA · Supply Chain",
    title: "Product Sourcing",
    summary:
      "For importers and product brands needing comparable factory quotes, physical samples, quality checks, and landed-cost clarity.",
    proof: `${SOURCING_CATALOG_STATS.totalUniqueProducts.toLocaleString()}-model OEM reference catalogue with PDFs & landed-cost tools.`,
    href: "/services/product-sourcing",
    cta: "Product Sourcing",
    secondaryHref: "/services/product-sourcing/catalog",
    secondaryLabel: "Search Catalogue",
  },
  {
    id: "software-automation",
    num: "02",
    icon: "code",
    badge: "Next.js · n8n · AI",
    title: "Software & AI Automation",
    summary:
      "For founders and operations teams replacing manual spreadsheets with custom web apps, storefronts, n8n workflows, or scoped AI agents.",
    proof: "Live PipelineOS CRM & StockFlow Inventory sandboxes plus 14 case studies.",
    href: "/services/web-development",
    cta: "Software & AI",
    secondaryHref: "/services/n8n-automation",
    secondaryLabel: "n8n & Agents",
  },
  {
    id: "creative-production",
    num: "03",
    icon: "clapperboard",
    badge: "Video · Motion · Brand",
    title: "Creative Production",
    summary:
      "For brands needing channel-ready video edits, short-form reels, motion graphics, brand systems, and social setup.",
    proof: "8 cleared portfolio edits, 5 studio demos, 4 visual demos & 3 voiceover cues.",
    href: "/services/creative-production",
    cta: "Creative Production",
    secondaryHref: "/services/branding",
    secondaryLabel: "Brand & Social",
  },
  {
    id: "gpu-compute",
    num: "04",
    icon: "layers",
    badge: "Single-Host · Quote-Led",
    title: "GPU & Linux Compute",
    summary:
      "For technical teams needing modest, operator-run workstation time for Blender renders, Linux dev/test, or bounded batch jobs.",
    proof: "Clear single-host boundaries and a scope estimator with zero invented rates.",
    href: "/services/gpu-compute",
    cta: "GPU & Compute",
    secondaryHref: "/tools/gpu-quote-estimator",
    secondaryLabel: "Scope Workload",
  },
  {
    id: "creator-library",
    num: "05",
    icon: "play",
    badge: "Free Downloads",
    title: "Creator Resource Library",
    summary:
      "For editors and 3D artists looking for Blender scenes, After Effects & Premiere templates, transitions, and 508 Oculus sound effects.",
    proof: "46 direct downloads separating 5 studio originals from 41 curated packs.",
    href: "/creator-library",
    cta: "Open Library",
  },
];

/**
 * Concise homepage route chooser guiding each visitor straight to the relevant
 * service area or download library.
 */
export function ServiceShowcaseHome() {
  return (
    <section className="section section--tight" id="service-funnels" aria-labelledby="home-funnels-title">
      <div className="container">
        <div className="section-head section-head--row">
          <div>
            <p className="eyebrow eyebrow--plain">How I can help</p>
            <h2 className="section-title" id="home-funnels-title">
              Choose the area that fits your project
            </h2>
          </div>
          <p className="section-sub section-sub--inline">
            Start in the section that matches your goal to review relevant examples, tools, and scope details.
          </p>
        </div>

        <div className="funnel-grid">
          {STUDIO_AREAS.map((card) => (
            <article key={card.id} className="panel funnel-card">
              <div className="funnel-card__top">
                <span className="funnel-card__num" aria-hidden="true">
                  {card.num}
                </span>
                <span className="badge badge--demo">{card.badge}</span>
              </div>

              <div className="funnel-card__head">
                <Icon name={card.icon} size={22} className="svc-card__icon" />
                <h3 className="card-title">{card.title}</h3>
              </div>

              <p className="funnel-card__summary">{card.summary}</p>
              <p className="fine-print funnel-card__proof">
                <strong>Proof:</strong> {card.proof}
              </p>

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

        <div className="funnel-directory-foot">
          <p className="fine-print">
            Comparing more than one area?{" "}
            <Link href="/services" prefetch={false} className="text-link">
              View all services side by side →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
