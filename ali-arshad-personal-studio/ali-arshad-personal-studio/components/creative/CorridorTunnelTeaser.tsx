import Link from "next/link";
import { CorridorArt } from "@/components/creative/CorridorArt";
import { Icon } from "@/components/ui/Icon";

const DEMO_HREF = "/services/creative-production#interactive-corridor-demo";

/**
 * Compact preview of the Creative Production corridor demonstration, used on
 * the Web Development funnel as evidence that bespoke interactive experiences
 * are part of the build offering. Intentionally static: the full WebGL demo
 * lives on one page only, and is never duplicated here.
 */
export function CorridorTunnelTeaser() {
  return (
    <section className="section section--tight" aria-labelledby="corridor-teaser-title">
      <div className="container">
        <div className="panel corridor-teaser">
          <CorridorArt
            className="corridor-teaser__art"
            title="Preview of the studio corridor demonstration: nested rectangular frames receding to a warm vanishing point."
          />
          <div className="corridor-teaser__body">
            <p className="eyebrow eyebrow--plain">Custom Interactive Web Experience</p>
            <h2 className="section-title section-title--sm" id="corridor-teaser-title">
              Bespoke real-time interaction, not a template widget
            </h2>
            <p>
              Alongside conventional Next.js builds, the studio writes original real-time interaction when a page genuinely needs it. The corridor
              demonstration is one worked example: nested geometric frames, restrained light, and a one-way forward journey, generated from code
              rather than downloaded as 3D assets — and it loads nothing until a visitor asks for it.
            </p>
            <Link href={DEMO_HREF} prefetch={false} className="btn btn--secondary btn--sm">
              <span>Open the corridor demonstration</span>
              <Icon name="arrow-up-right" size={14} className="btn__icon" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
