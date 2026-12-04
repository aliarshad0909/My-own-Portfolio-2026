import type { Metadata } from "next";
import Link from "next/link";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { Faq } from "@/components/ui/Faq";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { CREATOR_LIBRARY_PATH, CREATOR_LIBRARY_STATS } from "@/lib/creator-library";
import { GPU_COMPUTE_PATH } from "@/lib/gpu-compute";
import { pageMetadata } from "@/lib/seo";
import { isIndexable } from "@/lib/seo/publication";
import { SERVICE_HUBS, type ServiceHub } from "@/lib/seo/service-hubs";
import { SERVICES, contactHref } from "@/lib/services";
import { SOURCING_CATALOG_PATH, SOURCING_CATALOG_STATS } from "@/lib/sourcing-catalog-meta";
import { professionalServiceSchema, serviceListSchema, type FaqItem } from "@/lib/structured-data";
import { CREATIVE_PROOF_LABEL } from "@/lib/creative-videos";

const PUBLISHED_HUBS = SERVICE_HUBS.filter((h) => isIndexable(h.publicationState));

function hubsForPillar(pillarId: string): ServiceHub[] {
  return PUBLISHED_HUBS.filter((h) => h.pillarId === pillarId);
}

/**
 * Pages that belong to a pillar but are not SERVICE_HUBS, so `hubsForPillar`
 * cannot surface them. `/services/digital-marketing` is the Brand & Growth
 * umbrella over branding, social and outreach; before this it was reachable
 * from no editorial link anywhere on the site, only from the sitemap.
 */
const PILLAR_EXTRA_LINK: Record<string, { href: string; label: string }> = {
  "brand-growth": { href: "/services/digital-marketing", label: "Marketing overview" },
};

export const metadata: Metadata = pageMetadata({
  title: "Services: Sourcing, Software, Creative & GPU",
  description:
    "Product sourcing, custom software and AI automation, creative production, single-host GPU compute, and free creator downloads — led by Ali Arshad.",
  path: "/services",
});

type FunnelCard = {
  id: string;
  eyebrow: string;
  icon: IconName;
  title: string;
  delivery: string;
  bestFor: string;
  primaryHref: string;
  primaryLabel: string;
  proofHref: string;
  proofLabel: string;
  links: { label: string; href: string }[];
};

const SERVICE_FUNNELS: FunnelCard[] = [
  {
    id: "funnel-sourcing",
    eyebrow: "01 · Supply Chain",
    icon: "briefcase",
    title: "Product Sourcing & Procurement",
    delivery: "Direct by Ali Arshad · BBA Supply Chain",
    bestFor:
      "Importers and product brands seeking comparable factory quotes, physical sample verification, AQL quality checks, and landed-cost clarity.",
    primaryHref: "/services/product-sourcing",
    primaryLabel: "Open Product Sourcing",
    proofHref: SOURCING_CATALOG_PATH,
    proofLabel: `${SOURCING_CATALOG_STATS.totalUniqueProducts.toLocaleString()}-Model OEM Catalogue & PDFs`,
    links: [
      { label: "Product Sourcing Hub (9 Guides)", href: "/services/product-sourcing" },
      { label: "Searchable 1,436-Model Catalogue", href: SOURCING_CATALOG_PATH },
      { label: "Landed Cost Calculator", href: "/tools/landed-cost-calculator" },
      { label: "Supplier Comparison Calculator", href: "/tools/supplier-comparison-calculator" },
      { label: "Lantern Sourcing Case Study", href: "/case-studies/lantern-sourcing-platform" },
    ],
  },
  {
    id: "funnel-software",
    eyebrow: "02 · Engineering",
    icon: "code",
    title: "Software, Web Apps, AI Agents & n8n",
    delivery: "Direct by Ali Arshad",
    bestFor:
      "Founders and operations teams replacing spreadsheets with custom Next.js/PostgreSQL apps, storefronts, grounded AI agents, or self-hosted n8n workflows.",
    primaryHref: "/services/web-development",
    primaryLabel: "Open Software & AI",
    proofHref: "/products/pipelineos-crm",
    proofLabel: "PipelineOS CRM & StockFlow Live Sandboxes",
    links: [
      { label: "Web & App Development", href: "/services/web-development" },
      { label: "Ecommerce Development", href: "/services/ecommerce-development" },
      { label: "Business Dashboards", href: "/services/business-dashboards" },
      { label: "n8n Workflow Automation", href: "/services/n8n-automation" },
      { label: "AI Agent Development", href: "/services/ai-agents" },
    ],
  },
  {
    id: "funnel-creative",
    eyebrow: "03 · Media & Brand",
    icon: "clapperboard",
    title: "Creative Production, Video, 3D & Brand",
    delivery: "Direct by Ali Arshad",
    bestFor:
      "Brands needing channel-ready video edits, short-form reels, motion graphics, scripted Blender 3D visualization, brand systems, or Instagram setup.",
    primaryHref: "/services/creative-production",
    primaryLabel: "Open Creative Production",
    proofHref: "/services/creative-production#motion-examples",
    proofLabel: CREATIVE_PROOF_LABEL,
    links: [
      { label: "Creative Production Hub", href: "/services/creative-production" },
      { label: "Brand & Identity Systems", href: "/services/branding" },
      { label: "Social Media Setup & Management", href: "/services/social-media-management" },
      { label: "LinkedIn Outreach & Sales Dev", href: "/services/linkedin-outreach" },
      { label: "Halcyon Brand Case Study", href: "/case-studies/halcyon-brand-system" },
    ],
  },
  {
    id: "funnel-gpu",
    eyebrow: "04 · Workstation Compute",
    icon: "layers",
    title: "Small-Scale GPU & Linux Compute",
    delivery: "Quote-Led · Single-Host Capacity",
    bestFor:
      "Technical teams needing modest, operator-run workstation time for Blender 3D renders, Linux dev/test boxes, batch media jobs, or bounded AI evaluation.",
    primaryHref: GPU_COMPUTE_PATH,
    primaryLabel: "Open GPU & Compute",
    proofHref: "/tools/gpu-quote-estimator",
    proofLabel: "Workload Scope & Fit Estimator",
    links: [
      { label: "GPU & Compute Overview", href: GPU_COMPUTE_PATH },
      { label: "Supported vs. Unsupported Workloads", href: `${GPU_COMPUTE_PATH}/workloads` },
      { label: "Security & Operational Boundaries", href: `${GPU_COMPUTE_PATH}/security` },
      { label: "Single-Host vs. Cloud Dispatch", href: "/blog/single-host-gpu-compute-when-consultation-beats-cloud" },
    ],
  },
  {
    id: "funnel-library",
    eyebrow: "05 · Free Downloads",
    icon: "play",
    title: "Creator Resource Library",
    delivery: "Direct Downloads · Zero Email Gates",
    bestFor:
      "Editors, motion designers, and 3D artists looking for free studio originals alongside curated Blender scenes, AE/Premiere templates, and 508 Oculus SFX.",
    primaryHref: CREATOR_LIBRARY_PATH,
    primaryLabel: "Browse Creator Library",
    proofHref: CREATOR_LIBRARY_PATH,
    proofLabel: `${CREATOR_LIBRARY_STATS.totalResources} Verified Packages · ${CREATOR_LIBRARY_STATS.totalOculusSounds} SFX`,
    links: [
      { label: `All ${CREATOR_LIBRARY_STATS.totalResources} Download Packages`, href: CREATOR_LIBRARY_PATH },
      { label: "Original Studio vs. Curated Attribution", href: `${CREATOR_LIBRARY_PATH}#browse-library` },
    ],
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    q: "What services does Ali Arshad offer directly vs. with collaborators?",
    a: "Product sourcing coordination, web & SaaS development, e-commerce, analytics dashboards, AI agents, n8n automation, creative production, brand systems, and single-host GPU scoping are delivered directly by Ali Arshad. For specialist domains like deep security audits, blockchain, or parallel sprints, vetted collaborators join transparently through the Studio Network with Ali remaining your single point of contact.",
  },
  {
    q: "How do you work remotely with US and international clients?",
    a: "Ali Arshad Personal Studio operates remotely as an independent studio of one, with scheduled US time-zone overlap for discovery calls and milestone reviews. Every project starts with a plain-language written scope and ships through reviewable staging previews, with full repository and account ownership handed over directly.",
  },
  {
    q: "Are portfolio case studies client engagements or demonstrations?",
    a: "Software case studies and standalone apps are clearly labeled studio demonstrations, locally verified prototypes, or architecture concepts built under fictional companies — including live public sandboxes for PipelineOS CRM and StockFlow Inventory. Video edits explicitly separate cleared portfolio/client edits from first-party studio motion demos.",
  },
  {
    q: "What is included in a typical engagement?",
    a: "A short discovery conversation (or a brief exported from the Visual Project Planner), followed by a plain-language written scope covering what will be built, in what order, what it costs, and what it depends on from your side.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={professionalServiceSchema(
          PUBLISHED_HUBS.map((h) => ({ name: h.h1, path: `/services/${h.slug}` })),
        )}
      />
      <JsonLd data={serviceListSchema()} />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />
      <PageHero
        eyebrow="Services"
        title={
          <>
            Choose the area that <span className="accent">matches your goal</span>
          </>
        }
        lead="Select your discipline below to review dedicated guides, working proof, relevant tools, and clear scope boundaries."
      >
        <div className="hero__actions">
          <ButtonLink href="/contact">Start a Project</ButtonLink>
          <ButtonLink href="/work" variant="secondary" icon={null}>
            Inspect Portfolio Work
          </ButtonLink>
        </div>
      </PageHero>

      {/* Primary Service Directory */}
      <section className="section section--tight" id="compare-services" aria-labelledby="compare-services-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow eyebrow--plain">Direct paths by need</p>
            <h2 className="section-title section-title--sm" id="compare-services-title">
              {SERVICE_FUNNELS.length} studio areas — start directly where you need help
            </h2>
          </div>

          <div className="funnel-grid">
            {SERVICE_FUNNELS.map((funnel) => (
              <article key={funnel.id} className="panel funnel-card">
                <div className="funnel-card__top">
                  <span className="hub-deliverable__icon" aria-hidden="true">
                    <Icon name={funnel.icon} size={18} />
                  </span>
                  <span className="eyebrow eyebrow--plain" style={{ marginBottom: 0 }}>
                    {funnel.eyebrow}
                  </span>
                </div>

                <h3 className="card-title">{funnel.title}</h3>
                <p className="fine-print" style={{ marginTop: "-4px" }}>
                  {funnel.delivery}
                </p>
                <p className="funnel-card__summary">{funnel.bestFor}</p>

                <p className="fine-print funnel-card__proof">
                  <strong>Proof:</strong>{" "}
                  <Link href={funnel.proofHref} prefetch={false} className="text-link">
                    {funnel.proofLabel}
                  </Link>
                </p>

                <ul className="plain-list funnel-card__links">
                  {funnel.links.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} prefetch={false} className="text-link">
                        {item.label} →
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="funnel-card__actions">
                  <Link href={funnel.primaryHref} prefetch={false} className="btn btn--primary btn--sm">
                    <span>{funnel.primaryLabel}</span>
                    <Icon name="arrow-right" size={14} className="btn__icon" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Anchor-Preserving Capability Reference */}
      <section className="section section--surface" aria-labelledby="capability-reference-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow eyebrow--plain">Capability reference &amp; delivery boundaries</p>
            <h2 className="section-title section-title--sm" id="capability-reference-title">
              Who delivers what, across every capability
            </h2>
            <p className="section-sub">
              Clear breakdown of what Ali delivers directly versus specialist work coordinated transparently through the{" "}
              <Link href="/studio-network" prefetch={false} className="text-link">
                Studio Network
              </Link>
              .
            </p>
          </div>

          <div className="card-grid card-grid--2">
            {SERVICES.map((s, i) => {
              const matchedHubs = hubsForPillar(s.id);
              return (
                <article key={s.id} id={s.id} className="panel feature-card" aria-labelledby={`${s.id}-title`}>
                  <div className="funnel-card__top">
                    <span className="eyebrow eyebrow--plain" style={{ marginBottom: 0 }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`badge ${s.partnerDelivered ? "badge--partner" : "badge--demo"}`}>
                      {s.partnerDelivered ? "Coordinated with vetted partners" : "Delivered directly by Ali"}
                    </span>
                  </div>

                  <h3 className="card-title" id={`${s.id}-title`}>
                    {s.title}
                  </h3>
                  <p>{s.positioning}</p>

                  <ul className="check-list" style={{ marginTop: "6px" }}>
                    {s.capabilities.slice(0, 4).map((c) => (
                      <li key={c}>
                        <Icon name="check" size={15} />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>

                  {s.note ? (
                    <p className="fine-print" style={{ marginTop: "6px" }}>
                      <strong>Boundary:</strong> {s.note}
                    </p>
                  ) : null}

                  <div className="funnel-card__actions" style={{ marginTop: "auto", paddingTop: "10px", gap: "10px" }}>
                    {matchedHubs[0] ? (
                      <Link
                        href={s.id === "global-sourcing" ? "/services/product-sourcing" : `/services/${matchedHubs[0].slug}`}
                        prefetch={false}
                        className="btn btn--secondary btn--sm"
                      >
                        <span>Open hub</span>
                        <Icon name="arrow-up-right" size={14} className="btn__icon" />
                      </Link>
                    ) : (
                      <Link href="/studio-network" prefetch={false} className="btn btn--secondary btn--sm">
                        <span>Studio Network</span>
                        <Icon name="arrow-up-right" size={14} className="btn__icon" />
                      </Link>
                    )}
                    {PILLAR_EXTRA_LINK[s.id] ? (
                      <Link href={PILLAR_EXTRA_LINK[s.id].href} prefetch={false} className="text-link">
                        {PILLAR_EXTRA_LINK[s.id].label} →
                      </Link>
                    ) : null}
                    <Link href={contactHref(s)} prefetch={false} className="text-link">
                      Discuss scope →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <Faq id="services-faq" eyebrow="Common questions" title="Questions clients usually start with" items={FAQ_ITEMS} />

      <ContactCTA
        standalone
        title="Not sure where to start? Work backward from your goal."
        text="Share what you are trying to source, build, automate, or produce — you will receive a direct scope read and honest next steps."
        button="Start a conversation"
        secondaryHref="/project-planner"
        secondaryLabel="Open Visual Project Planner"
      />
    </>
  );
}
