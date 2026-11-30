import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SOURCING_CATALOG_STATS } from "@/lib/sourcing-catalog-meta";

type FunnelCard = {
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

const FUNNEL_CARDS: FunnelCard[] = [
  {
    id: "product-sourcing",
    num: "01",
    icon: "globe",
    badge: "BBA Supply Chain · 10+ Years",
    title: "Product Sourcing",
    summary:
      "Supplier discovery, comparable quotes, sample evaluation, quality checks, export packing, and EXW-to-DDP landed-cost clarity.",
    proof: `${SOURCING_CATALOG_STATS.totalUniqueProducts.toLocaleString()}-model OEM catalogue with individual PDFs + Landed Cost & MOQ tools.`,
    href: "/services/product-sourcing",
    cta: "Enter Product Sourcing",
    secondaryHref: "/services/product-sourcing/catalog",
    secondaryLabel: "Search Catalogue",
  },
  {
    id: "software-automation",
    num: "02",
    icon: "code",
    badge: "Next.js · n8n · AI Agents",
    title: "Software & AI Automation",
    summary:
      "Custom Next.js web apps, storefronts, operational dashboards, self-hostable n8n workflows, and grounded AI agents with human hand-off.",
    proof: "Live PipelineOS CRM & StockFlow Inventory sandboxes plus 14 architecture case studies.",
    href: "/services/web-development",
    cta: "Explore Software & AI",
    secondaryHref: "/services/n8n-automation",
    secondaryLabel: "n8n & AI Agents",
  },
  {
    id: "creative-production",
    num: "03",
    icon: "clapperboard",
    badge: "Video · Motion · Brand · 3D",
    title: "Creative Production",
    summary:
      "Long-form & 9:16 social video editing, motion graphics, brand identity systems, Photoshop/Illustrator craft, and social setup.",
    proof: "8 authorized portfolio edits, 5 studio motion/narrative demos, 4 visual demos & 3 VO cues.",
    href: "/services/creative-production",
    cta: "Explore Creative Production",
    secondaryHref: "/services/branding",
    secondaryLabel: "Brand & Social",
  },
  {
    id: "gpu-compute",
    num: "04",
    icon: "layers",
    badge: "Small-Scale · Quote-Led",
    title: "GPU & Linux Compute",
    summary:
      "Modest, operator-run single-host workstation compute for Blender rendering, Linux dev/test, batch encoding, and bounded AI evaluation.",
    proof: "Transparent single-host limits, security boundaries, and a zero-invented-rate scope estimator.",
    href: "/services/gpu-compute",
    cta: "Review GPU Compute",
    secondaryHref: "/tools/gpu-quote-estimator",
    secondaryLabel: "Scope Workload",
  },
  {
    id: "creator-library",
    num: "05",
    icon: "play",
    badge: "Free Downloads · Attribution Clear",
    title: "Creator Resource Library",
    summary:
      "Dedicated hub for Blender scenes, After Effects & Premiere templates, transitions, and 508 indexed Oculus Audio Pack 01 sound effects.",
    proof: "46 direct CDN downloads separating 5 studio originals from 41 curated third-party packs.",
    href: "/creator-library",
    cta: "Open Resource Library",
  },
];

/**
 * Concise homepage funnel router helping visitors immediately choose the single
 * relevant area for their need without mixing unrelated services or filler cards.
 */
export function ServiceShowcaseHome() {
  return (
    <section className="section section--tight" id="service-funnels" aria-labelledby="home-funnels-title">
      <div className="container">
        <div className="section-head section-head--row">
          <div>
            <p className="eyebrow eyebrow--plain">Choose your area</p>
            <h2 className="section-title" id="home-funnels-title">
              Five focused destinations — pick only what fits your need
            </h2>
          </div>
          <p className="section-sub section-sub--inline">
            Each section below stays dedicated to its own audience, proof, and next step. No overlapping agency menus or unrelated detours.
          </p>
        </div>

        <div className="funnel-grid">
          {FUNNEL_CARDS.map((card) => (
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
            Comparing multiple needs or unsure where your project fits?{" "}
            <Link href="/services" prefetch={false} className="text-link">
              View all services side by side →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
