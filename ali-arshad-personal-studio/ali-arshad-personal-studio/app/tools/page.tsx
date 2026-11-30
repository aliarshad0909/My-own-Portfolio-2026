import type { Metadata } from "next";
import Link from "next/link";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { pageMetadata } from "@/lib/seo";
import { shouldRender } from "@/lib/seo/publication";
import { TOOLS, toolState } from "@/lib/tools/catalog";

type ToolEntry = (typeof TOOLS)[number];

export const metadata: Metadata = pageMetadata({
  title: "Calculator Centre: 12 Business & Sourcing Tools",
  description:
    "Twelve free browser calculators grouped by funnel: product sourcing landed cost, MOQ & FX, software & automation ROI, and GPU workload scoping.",
  path: "/tools",
});

type ToolGroup = {
  id: string;
  eyebrow: string;
  title: string;
  funnelHref: string;
  funnelLabel: string;
  slugs: readonly string[];
};

const TOOL_GROUPS: readonly ToolGroup[] = [
  {
    id: "sourcing-tools",
    eyebrow: "Funnel 01 · Product Sourcing & Import",
    title: "Sourcing, landed-cost & international freight calculators",
    funnelHref: "/services/product-sourcing",
    funnelLabel: "Open Product Sourcing Hub →",
    slugs: [
      "landed-cost-calculator",
      "supplier-comparison-calculator",
      "moq-quantity-helper",
      "shipping-cost-calculator",
      "currency-exchange-calculator",
    ],
  },
  {
    id: "software-tools",
    eyebrow: "Funnel 02 · Software, SaaS & Automation",
    title: "Build scoping, automation ROI & business economics calculators",
    funnelHref: "/services/web-development",
    funnelLabel: "Open Software & Automation →",
    slugs: [
      "web-project-estimator",
      "automation-roi-calculator",
      "saas-cost-calculator",
      "profit-margin-calculator",
      "inventory-reorder-calculator",
      "project-budget-calculator",
    ],
  },
  {
    id: "gpu-tools",
    eyebrow: "Funnel 04 · Small-Scale GPU & Linux Compute",
    title: "Single-host workload & VRAM fit scoping",
    funnelHref: "/services/gpu-compute",
    funnelLabel: "Open GPU & Compute Hub →",
    slugs: ["gpu-quote-estimator"],
  },
];

export default function ToolsPage() {
  const liveTools = TOOLS.filter((t) => shouldRender(toolState(t)));
  const bySlug = new Map<string, ToolEntry>(liveTools.map((t) => [t.slug, t]));

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Calculator Centre", path: "/tools" },
        ]}
      />
      <PageHero
        eyebrow="Calculator Centre · 12 Free Browser Tools"
        title="Practical tools grouped by customer funnel."
        lead="Run landed-cost checks, compare supplier quotes, model automation payback, or scope a single-host compute workload — free, transparent, and zero email gates."
      />

      <div className="container section section--tight-top">
        {TOOL_GROUPS.map((group) => {
          const groupTools = group.slugs
            .map((slug) => bySlug.get(slug))
            .filter((t): t is ToolEntry => t !== undefined);
          if (groupTools.length === 0) return null;

          return (
            <section key={group.id} id={group.id} className="tools-group" aria-labelledby={`${group.id}-title`}>
              <div className="tools-group__head">
                <div>
                  <p className="eyebrow eyebrow--plain">{group.eyebrow}</p>
                  <h2 className="section-title section-title--sm" id={`${group.id}-title`}>
                    {group.title}
                  </h2>
                </div>
                <Link href={group.funnelHref} prefetch={false} className="arrow-link">
                  <span>{group.funnelLabel}</span>
                </Link>
              </div>

              <ul className="tools-hub-grid">
                {groupTools.map((t, index) => (
                  <li key={t.slug} className="tool-card reveal">
                    <Link href={`/tools/${t.slug}`} prefetch={false} className="tool-card__link">
                      <div className="tool-card__head">
                        <span className="tool-card__icon" aria-hidden="true">
                          <Icon name={t.icon} size={22} />
                        </span>
                        <span className="tool-card__cat">{t.category}</span>
                        <span className="tool-card__num" aria-hidden="true">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <h3 className="tool-card__title">{t.h1}</h3>
                      <p className="tool-card__lead">{t.lead}</p>
                      <p className="tool-card__meta">{t.previewHighlight}</p>

                      <span className="tool-card__cta">
                        <span>Open calculator</span>
                        <Icon name="arrow-up-right" size={16} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        <p className="fine-print tools-hub-note">
          Every calculator runs on unit-tested domain logic with visible formulas and transparent caveats. Live currency rates are proxied and cached
          server-side with instant manual-rate fallback when needed.
        </p>
      </div>

      <ContactCTA
        standalone
        eyebrow="Turn numbers into action"
        title="Want to review your figures on a real project scope?"
        text="Share your goals, operational numbers or requirements and I will reply with honest phasing, realistic costs and clear next steps."
        button="Let's Discuss Your Project"
        secondaryHref="/services"
        secondaryLabel="Explore Services"
      />
    </>
  );
}
