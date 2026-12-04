import Image from "next/image";
import { StudioHeroCanvasLoader } from "@/components/three/StudioHeroCanvasLoader";
import { Icon, type IconName } from "@/components/ui/Icon";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { SITE } from "@/lib/site";

const DISCIPLINES: { icon: IconName; label: string; href: string }[] = [
  { icon: "globe", label: "Product Sourcing", href: "/services/product-sourcing" },
  { icon: "code", label: "Software & AI", href: "/services/web-development" },
  { icon: "clapperboard", label: "Creative Production", href: "/services/creative-production" },
];

/**
 * Direct, customer-led introduction with clear routes into the studio's work.
 */
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__accent" aria-hidden="true" />
      {/* One small coral/amber geometric accent: desktop only, loaded after paint,
          skipped entirely without WebGL or under prefers-reduced-motion. */}
      <StudioHeroCanvasLoader />
      <div className="container hero__inner hero__inner--portrait">
        <div className="hero__copy enter">
          <p className="eyebrow">
            {SITE.name} · Work directly with Ali Arshad
          </p>

          <h1 className="hero__title" id="hero-title">
            <span className="hero__line">Need to source,</span>
            <span className="hero__line hero__line--accent">build, or create?</span>
          </h1>

          {/* Names the audience and the three outcomes in one breath. The studio's
              other two areas (compute, resource library) are deliberately left to
              the cards below rather than crowded into the hero. */}
          <p className="hero__lead">
            I work directly with founders and small teams — sourcing products, building the software that runs the operation, and producing the
            video and brand work around it. Specialists join only when a project needs them.
          </p>

          <div className="hero__actions">
            <TrackedLink
              href="/contact"
              event="cta_click"
              props={{ placement: "hero", label: "Start a Project" }}
              className="btn btn--primary btn--md"
            >
              <span>Start a Project</span>
              <Icon name="arrow-up-right" size={18} className="btn__icon" />
            </TrackedLink>
            <a href="#service-funnels" className="btn btn--secondary btn--md">
              <span>Explore Services</span>
            </a>
          </div>

          <ul className="hero__disciplines" aria-label="Primary studio services">
            {DISCIPLINES.map((d) => (
              <li key={d.label}>
                <TrackedLink
                  href={d.href}
                  event="cta_click"
                  props={{ placement: "hero-discipline", label: d.label }}
                  className="hero__discipline-link"
                >
                  <Icon name={d.icon} size={16} />
                  <span>{d.label}</span>
                </TrackedLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__stage hero__stage--portrait">
          <div className="hero__portrait-stage enter enter--portrait">
            <Image
              src="/images/portraits/portrait-hero.webp"
              alt="Ali Arshad, founder of Ali Arshad Personal Studio"
              width={1024}
              height={1536}
              priority
              fetchPriority="high"
              sizes="(min-width: 1280px) 480px, (min-width: 1024px) 36vw, 80vw"
              className="hero__portrait-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
