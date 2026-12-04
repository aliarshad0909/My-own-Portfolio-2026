import type { Metadata } from "next";
import Link from "next/link";
import { FunnelSubnav } from "@/components/layout/FunnelSubnav";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { SourcingCatalogShowcase } from "@/components/sourcing/SourcingCatalogShowcase";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ButtonLink } from "@/components/ui/Button";
import { EditorialMedia } from "@/components/ui/EditorialMedia";
import { Faq } from "@/components/ui/Faq";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { pageMetadata } from "@/lib/seo";
import { FUNNEL_SUBNAVS } from "@/lib/site";
import {
  PRODUCT_SOURCING_CONTACT_SERVICE,
  PRODUCT_SOURCING_PATH,
  SOURCING_OVERVIEW_FAQS,
  SOURCING_RESPONSIBILITY_SPLIT,
  SOURCING_SUBPAGES,
  SOURCING_TOOLS,
  SOURCING_WORKFLOW,
} from "@/lib/sourcing";
import {
  MASTER_CATALOG_PDF_PATH,
  SOURCING_CATALOG_PATH,
  SOURCING_CATALOG_STATS,
} from "@/lib/sourcing-catalog-meta";
import { singleServiceSchema } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "Product Sourcing & Supply Chain Coordination",
  description:
    "Catalog-backed OEM product sourcing across 1,436 reference models, comparable factory quotes, quality checkpoints, and Incoterms landed-cost modeling.",
  path: PRODUCT_SOURCING_PATH,
});

export default function ProductSourcingPage() {
  const contactHref = `/contact?service=${encodeURIComponent(PRODUCT_SOURCING_CONTACT_SERVICE)}`;

  return (
    <>
      <JsonLd
        data={singleServiceSchema({
          name: "Product Sourcing & Supply Chain Coordination",
          description:
            "End-to-end sourcing coordination grounded in a BBA in Supply Chain Management and hands-on product sourcing experience: supplier research, comparable quotes, sample evaluation, quality checkpoints, packing prep, and Incoterms clarity.",
          path: PRODUCT_SOURCING_PATH,
          serviceType: "Product Sourcing & Procurement Coordination",
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Product Sourcing", path: PRODUCT_SOURCING_PATH },
        ]}
      />

      <PageHero
        eyebrow="Product Sourcing · BBA in Supply Chain"
        title={
          <>
            Product sourcing &amp; supplier coordination, <span className="accent">grounded in real numbers</span>
          </>
        }
        lead="From product briefs and comparable supplier quotes to sample evaluation, quality checkpoints, export packing, and honest Incoterms modeling — led directly by Ali Arshad."
        aside={
          <EditorialMedia
            src="/images/sourcing-catalog/luggage-collection.webp"
            alt="Multi-color hard-shell PP and polycarbonate spinner suitcases from curated OEM sourcing reference catalog"
            badge="Catalog reference · OEM product"
            caption="Curated non-confidential examples across appliances, luggage, mobile accessories, LED lighting, toys, custom apparel, and fashion jewelry — zero supplier contacts or raw quotes published."
            priority
          />
        }
      >
        <div className="hero__actions">
          <ButtonLink href={contactHref}>Request a sourcing quote</ButtonLink>
          <ButtonLink href={SOURCING_CATALOG_PATH} variant="secondary" icon={null}>
            Search {SOURCING_CATALOG_STATS.totalUniqueProducts.toLocaleString()} catalog products
          </ButtonLink>
          {/* Tertiary: a download is not a next step for a first-time visitor, so it
              reads as a link rather than a third button competing with the quote CTA. */}
          <a
            href={MASTER_CATALOG_PDF_PATH}
            target="_blank"
            rel="noopener noreferrer"
            download="Ali-Arshad-Product-Sourcing-Catalogue.pdf"
            className="arrow-link hero__tertiary"
          >
            <span>Or download the Master Catalogue (PDF)</span>
            <Icon name="arrow-up-right" size={15} />
          </a>
        </div>
      </PageHero>

      <FunnelSubnav
        label="Product Sourcing navigation"
        items={FUNNEL_SUBNAVS.sourcing}
        currentPath={PRODUCT_SOURCING_PATH}
      />

      <section className="container" aria-label="Sourcing scope and role disclosure">
        {/* The full boundary is preserved verbatim in the disclosure. What changed is
            that it no longer occupies the second screen of the page as an alert. */}
        <p className="scope-line">
          Ali is an independent sourcing coordinator — not a factory owner, customs broker or freight forwarder.
        </p>
        <details className="disclosure">
          <summary>Exactly what is coordinated, and what qualified third parties handle</summary>
          <p>
            Ali Arshad Personal Studio coordinates supplier research, competitive quote comparison, sample evaluation, agreed quality
            checkpoints, and delivery-option analysis. We are <strong>not</strong> a factory owner, licensed customs broker, or freight
            forwarder — manufacturing, accredited lab certification, customs clearance, and route-dependent DDP delivery rely on qualified
            suppliers and licensed third-party providers.
          </p>
        </details>
      </section>

      {/* Catalog-Backed Product Examples Showcase */}
      <section className="section section--tight" aria-labelledby="sourcing-catalog-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow eyebrow--plain">Catalog-backed visual showcase</p>
            <h2 className="section-title" id="sourcing-catalog-title">
              Representative product lines from reviewed sourcing catalogs
            </h2>
            <p className="section-sub">
              Each showcase card highlights real product specifications, packaging formats, and compliance checkpoints — omitting private supplier
              names, phone numbers, and outdated wholesale prices.
            </p>
          </div>

          <SourcingCatalogShowcase compact />

          <div style={{ marginTop: "22px", display: "flex", flexWrap: "wrap", gap: "18px", alignItems: "center" }}>
            <Link href={SOURCING_CATALOG_PATH} prefetch={false} className="arrow-link">
              <span>Search all {SOURCING_CATALOG_STATS.totalUniqueProducts.toLocaleString()} catalog products &amp; PDFs</span>
              <Icon name="arrow-right" size={15} />
            </Link>
            <Link href={`${PRODUCT_SOURCING_PATH}/categories`} prefetch={false} className="arrow-link">
              <span>Compare all 7 sourcing categories &amp; QC checklists</span>
              <Icon name="arrow-right" size={15} />
            </Link>
            <Link href="/case-studies/lantern-sourcing-platform" prefetch={false} className="arrow-link">
              <span>Lantern Sourcing Case Study</span>
              <Icon name="arrow-right" size={15} />
            </Link>
            <Link href="/blog/product-sourcing-landed-cost-catalog-checklist" prefetch={false} className="arrow-link">
              <span>Read: Why factory unit price misleads buyers</span>
              <Icon name="arrow-right" size={15} />
            </Link>
            {/* Reciprocal link. /services/global-sourcing already pointed here, but
                not the other way round, so the two sourcing pages read as rivals
                rather than as the catalogue funnel and the analysis hub. */}
            <Link href="/services/global-sourcing" prefetch={false} className="arrow-link">
              <span>Supplier research &amp; landed-cost analysis</span>
              <Icon name="arrow-right" size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* 7-Stage Sourcing Workflow & Responsibility Split */}
      <section className="section section--surface" aria-labelledby="sourcing-workflow-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow eyebrow--plain">Seven-stage customer journey</p>
            <h2 className="section-title" id="sourcing-workflow-title">
              Brief to delivery handoff — gated by written customer approval
            </h2>
            <p className="section-sub">
              Nothing moves into paid samples, bulk manufacturing, or freight booking without your written sign-off on verified commercial terms.
            </p>
          </div>

          <ol className="sourcing-flow-grid">
            {SOURCING_WORKFLOW.map((stage) => (
              <li key={stage.step} className="sourcing-flow-step">
                <div className="sourcing-flow-step__top">
                  <span className="hub-process__num">{stage.step}</span>
                  <span className="badge badge--demo">{stage.gate}</span>
                </div>
                <h3 className="sourcing-flow-step__title">{stage.label}</h3>
                <p className="sourcing-flow-step__detail">{stage.detail}</p>
              </li>
            ))}
          </ol>

          <div className="split-cards" style={{ marginTop: "24px" }}>
            <div className="panel">
              <p className="eyebrow eyebrow--plain">What Ali coordinates directly</p>
              <h3 className="card-title" style={{ marginBottom: "12px" }}>
                Direct studio coordination
              </h3>
              <ul className="check-list check-list--spaced">
                {SOURCING_RESPONSIBILITY_SPLIT.directCoordination.map((item) => (
                  <li key={item}>
                    <Icon name="check" size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="panel">
              <p className="eyebrow eyebrow--plain">Licensed &amp; specialized third parties</p>
              <h3 className="card-title" style={{ marginBottom: "12px" }}>
                Handled by suppliers, labs &amp; licensed providers
              </h3>
              <ul className="check-list check-list--spaced">
                {SOURCING_RESPONSIBILITY_SPLIT.externalSpecialists.map((item) => (
                  <li key={item}>
                    <Icon name="shield" size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 9 Focused Sourcing Subpages */}
      <section className="section" aria-labelledby="sourcing-guides-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow eyebrow--plain">Deep-dive sourcing guides</p>
            <h2 className="section-title" id="sourcing-guides-title">
              Explore every stage of sourcing, quote comparison, QC, and shipping
            </h2>
          </div>

          <ul className="hub-card-grid">
            {SOURCING_SUBPAGES.map((sub, i) => (
              <li key={sub.slug}>
                <Link href={`${PRODUCT_SOURCING_PATH}/${sub.slug}`} prefetch={false} className="hub-link-card">
                  <span className="hub-link-card__kind">{String(i + 1).padStart(2, "0")} · Sourcing Guide</span>
                  <span className="hub-link-card__title">
                    <span>{sub.navLabel}</span>
                    <Icon name="arrow-up-right" size={16} />
                  </span>
                  <span className="hub-link-card__desc">{sub.lead}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Calculators */}
      <section className="section section--surface" aria-labelledby="sourcing-tools-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow eyebrow--plain">Interactive sourcing calculators &amp; live FX</p>
            <h2 className="section-title" id="sourcing-tools-title">
              Model landed cost, supplier offers, MOQ, carton CBM, and USD/CNY rates
            </h2>
            <p className="section-sub">
              Every calculator runs transparently in your browser with visible formulas and honest planning caveats — zero email gates.
            </p>
          </div>

          <ul className="hub-card-grid">
            {SOURCING_TOOLS.map((tool) => (
              <li key={tool.href}>
                <Link href={tool.href} prefetch={false} className="hub-link-card">
                  <span className="hub-link-card__kind">Planning Calculator</span>
                  <span className="hub-link-card__title">
                    <span>{tool.title}</span>
                    <Icon name="arrow-up-right" size={16} />
                  </span>
                  <span className="hub-link-card__desc">{tool.description}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: "20px" }}>
            <Link href={`${PRODUCT_SOURCING_PATH}/freight-incoterms`} prefetch={false} className="arrow-link">
              <span>Compare EXW, FOB, CIF, DAP &amp; DDP in the Freight &amp; Incoterms Guide</span>
              <Icon name="arrow-right" size={15} />
            </Link>
          </div>
        </div>
      </section>

      <Faq
        id="faq-product-sourcing"
        eyebrow="Common questions"
        title="Product sourcing: practical questions"
        items={SOURCING_OVERVIEW_FAQS}
      />

      <ContactCTA
        standalone
        eyebrow="Start a sourcing inquiry"
        title="Need fresh supplier quotes, sample checks, or landed-cost clarity?"
        text="Share your product specifications, destination market, and rough target quantity. You will receive an honest feasibility read and clear next steps."
        button="Request a sourcing quote"
        href={contactHref}
        secondaryHref="/tools/landed-cost-calculator"
        secondaryLabel="Estimate Landed Cost First"
      />
    </>
  );
}
