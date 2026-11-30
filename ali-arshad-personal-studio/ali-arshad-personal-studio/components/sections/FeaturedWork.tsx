import Image from "next/image";
import Link from "next/link";
import { ArrowLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { LIVE_PRODUCT_SLUGS, PROJECTS, type Project } from "@/lib/projects";
import { SOURCING_CATALOG_STATS } from "@/lib/sourcing-catalog-meta";

/**
 * Concise, cross-funnel proof showcase on the homepage:
 * 1) Two live interactive software sandboxes (PipelineOS CRM & StockFlow Inventory)
 * 2) Two quick proof cards for Product Sourcing & Creative Production
 * Replaces two overlapping homepage sections so visitors verify real work fast.
 */
export function FeaturedWork() {
  const liveProducts = LIVE_PRODUCT_SLUGS.map((slug) => PROJECTS.find((p) => p.slug === slug)).filter(
    (p): p is Project => p !== undefined,
  );

  return (
    <section className="section section--surface" id="live-product-demonstrations" aria-labelledby="featured-work-title">
      <div className="container">
        <div className="section-head section-head--row">
          <div>
            <p className="eyebrow eyebrow--plain">Verify the work directly</p>
            <h2 className="section-title" id="featured-work-title">
              Test live builds &amp; inspect proof before reaching out
            </h2>
          </div>
          <ArrowLink href="/work">Browse full work archive</ArrowLink>
        </div>

        <div className="demo-grid">
          {liveProducts.map((product) => (
            <article key={product.slug} className="demo-card">
              <Link
                href={`/case-studies/${product.slug}`}
                prefetch={false}
                className="demo-card__media"
                aria-label={`Read the ${product.title} case study`}
              >
                <Image
                  src={product.cover.src}
                  alt={product.cover.alt}
                  width={product.cover.width}
                  height={product.cover.height}
                  sizes="(min-width: 1024px) 580px, 94vw"
                  className="demo-card__img"
                />
                <span className="demo-card__media-pill">Live Interactive Sandbox</span>
              </Link>

              <div className="demo-card__body">
                <div className="demo-card__badges">
                  <span className="badge badge--live">Live Sandbox</span>
                  <span className="badge badge--type">Studio Demonstration</span>
                </div>
                <h3 className="demo-card__title">
                  <Link href={`/case-studies/${product.slug}`} prefetch={false}>
                    {product.title}
                  </Link>
                </h3>
                <p className="demo-card__desc">{product.summary}</p>
                <div className="demo-card__actions">
                  {product.liveUrl ? (
                    <TrackedLink
                      href={product.liveUrl}
                      external
                      event="demo_launch"
                      props={{ product: product.slug, placement: "homepage" }}
                      className="btn btn--primary btn--sm"
                    >
                      <span>Launch Live Demo</span>
                      <Icon name="arrow-up-right" size={15} className="btn__icon" />
                    </TrackedLink>
                  ) : null}
                  <Link href={`/case-studies/${product.slug}`} prefetch={false} className="btn btn--secondary btn--sm">
                    <span>Case Study</span>
                    <Icon name="arrow-right" size={14} className="btn__icon" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <ul className="hub-card-grid" style={{ marginTop: "20px" }}>
          <li>
            <Link href="/services/product-sourcing/catalog" prefetch={false} className="hub-link-card">
              <span className="hub-link-card__kind">Product Sourcing Proof</span>
              <span className="hub-link-card__title">
                <span>{SOURCING_CATALOG_STATS.totalUniqueProducts.toLocaleString()}-Model OEM Reference Catalogue &amp; PDFs</span>
                <Icon name="arrow-up-right" size={16} />
              </span>
              <span className="hub-link-card__desc">
                Search 7 product categories with individual branded PDFs, documented specs, and landed-cost calculators.
              </span>
            </Link>
          </li>
          <li>
            <Link href="/services/creative-production#motion-examples" prefetch={false} className="hub-link-card">
              <span className="hub-link-card__kind">Creative Production Proof</span>
              <span className="hub-link-card__title">
                <span>13 Playable Videos, 4 Visual Demos &amp; 3 Voiceover Cues</span>
                <Icon name="arrow-up-right" size={16} />
              </span>
              <span className="hub-link-card__desc">
                Review authorized client/portfolio edits separately from studio motion demos, Photoshop, Illustrator, and 3D work.
              </span>
            </Link>
          </li>
          <li>
            <Link href="/case-studies" prefetch={false} className="hub-link-card">
              <span className="hub-link-card__kind">Engineering Case Studies</span>
              <span className="hub-link-card__title">
                <span>14 Technical Architecture Write-Ups &amp; 12 Software Demos</span>
                <Icon name="arrow-up-right" size={16} />
              </span>
              <span className="hub-link-card__desc">
                Inspect real code architecture across storefronts, n8n workflows, grounded AI agents, and analytics dashboards.
              </span>
            </Link>
          </li>
        </ul>

        <p className="fine-print fw__note">
          Disclosure: Software sandboxes and case studies are studio demonstrations built under fictional brands and seeded data — never presented as
          paid client deployments. Authorized portfolio video edits preserve their original credits.
        </p>
      </div>
    </section>
  );
}
