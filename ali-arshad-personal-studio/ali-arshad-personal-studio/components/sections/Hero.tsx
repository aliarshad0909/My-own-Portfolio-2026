import Image from "next/image";
import { StudioHeroCanvasLoader } from "@/components/three/StudioHeroCanvasLoader";
import { ChangingFocus } from "@/components/ui/ChangingFocus";
import { Icon, type IconName } from "@/components/ui/Icon";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { SITE } from "@/lib/site";

const DISCIPLINES: { icon: IconName; label: string; href: string }[] = [
  { icon: "globe", label: "Product Sourcing", href: "/services/product-sourcing" },
  { icon: "code", label: "Software & AI Automation", href: "/services/web-development" },
  { icon: "clapperboard", label: "Creative Production", href: "/services/creative-production" },
  { icon: "layers", label: "Small-Scale GPU Compute", href: "/services/gpu-compute" },
];

/**
 * Concise editorial hero introducing Ali Arshad Personal Studio and guiding
 * visitors immediately to the right service funnel or inquiry step.
 */
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__accent" aria-hidden="true" />
      <StudioHeroCanvasLoader />
      <div className="container hero__inner hero__inner--portrait">
        <div className="hero__copy enter">
          <p className="eyebrow">
            {SITE.name} — {SITE.descriptor}
          </p>

          <ChangingFocus />

          <h1 className="hero__title" id="hero-title">
            <span className="hero__line">Product sourcing,</span>
            <span className="hero__line hero__line--accent">software, AI &amp; creative</span>
            <span className="hero__line">in one focused studio.</span>
          </h1>

          <p className="hero__lead">
            Work directly with Ali Arshad across four clear practices — catalog-backed product sourcing, custom Next.js &amp; AI automation systems,
            video and brand production, and small-scale quote-led GPU compute.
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
              <span>Choose Your Service</span>
            </a>
            <TrackedLink
              href="/work"
              event="cta_click"
              props={{ placement: "hero", label: "Inspect Proof & Work" }}
              className="btn btn--secondary btn--md"
            >
              <span>Inspect Proof</span>
            </TrackedLink>
          </div>

          <ul className="hero__disciplines" aria-label="Focused service areas">
            {DISCIPLINES.map((d) => (
              <li key={d.label}>
                <TrackedLink href={d.href} event="cta_click" props={{ placement: "hero-discipline", label: d.label }} className="hero__discipline-link">
                  <Icon name={d.icon} size={16} />
                  <span>{d.label}</span>
                </TrackedLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Homepage hero portrait only; the 3D studio mark remains on other pages. */}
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
