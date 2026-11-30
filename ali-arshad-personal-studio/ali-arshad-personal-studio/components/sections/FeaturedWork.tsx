import Image from "next/image";
import Link from "next/link";
import { ArrowLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { LIVE_PRODUCT_SLUGS, PROJECTS, type Project } from "@/lib/projects";
import { SOURCING_CATALOG_STATS } from "@/lib/sourcing-catalog-meta";

/**
 * Curated homepage proof section: two live interactive software sandboxes
 * paired with direct links to the sourcing catalogue, creative reel, and
 * full portfolio archive.
 */
export function FeaturedWork() {
  const liveProducts = LIVE_PRODUCT_SLUGS.map((slug) => PROJECTS.find((p) => p.slug === slug)).filter(
    (p): p is Project => p !== undefined,
  );

  return (
    <section className="section section--surface section--tight" id="live-product-demonstrations" aria-labelledby="featured-work-title">
      <div className="container">
        <div className="section-head section-head--row">
          <div>
            <p className="eyebrow eyebrow--plain">Selected proof</p>
            <h2 className="section-title section-title--sm" id="featured-work-title">
              Test working builds before reaching out
            </h2>
          </div>
          <ArrowLink href="/work">Full work archive</ArrowLink>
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
                <span className="demo-card__media-pill">Live Sandbox</span>
              </Link>

              <div className="demo-card__body">
                <div className="demo-card__badges">
                  <span className="badge badge--live">Live Sandbox</span>
                  <span className="badge badge--type">Studio Demo</span>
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
                      <span>Open Live Demo</span>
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

        <div className="panel home-proof-strip" style={{ marginTop: "20px" }}>
          <span className="label">More proof:</span>
          <div className="location-pill-list">
            <Link href="/services/product-sourcing/catalog" prefetch={false} className="location-pill">
              {SOURCING_CATALOG_STATS.totalUniqueProducts.toLocaleString()}-Model Sourcing Catalogue →
            </Link>
            <Link href="/services/creative-production#motion-examples" prefetch={false} className="location-pill">
              13 Playable Videos &amp; 4 Visual Demos →
            </Link>
            <Link href="/case-studies" prefetch={false} className="location-pill">
              14 Technical Case Studies →
            </Link>
          </div>
        </div>

        <p className="fine-print fw__note">
          Software sandboxes and case studies are studio demonstrations built with fictional data — not paid client deployments. Cleared portfolio
          video edits preserve their original credits.
        </p>
      </div>
    </section>
  );
}
