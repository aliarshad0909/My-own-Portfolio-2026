import Link from "next/link";
import { CorridorArt } from "@/components/creative/CorridorArt";
import { Icon } from "@/components/ui/Icon";

const DEMO_HREF = "/services/creative-production#interactive-corridor-demo";

/**
 * Compact cross-link from the Web Development funnel to the studio's one
 * interactive experiment, which lives on Creative Production.
 *
 * Deliberately small and deliberately last on the page: real software demos
 * are the proof on this funnel, and this must not look like one of them. The
 * full WebGL corridor is never duplicated here — this is a still and a link.
 */
export function CorridorTunnelTeaser() {
  return (
    <section className="section section--tight" aria-labelledby="corridor-teaser-title">
      <div className="container">
        <div className="panel corridor-teaser">
          <CorridorArt
            className="corridor-teaser__art"
            title="Preview of the studio corridor experiment: a lit corridor in one-point perspective with a warm doorway at the far end."
          />
          <div className="corridor-teaser__body">
            <p className="eyebrow eyebrow--plain">Also from the studio · Creative Production</p>
            <h2 className="section-title section-title--sm" id="corridor-teaser-title">
              When a page genuinely needs real-time interaction
            </h2>
            <p>
              Most builds do not. When one does, the studio writes it rather than dropping in a widget — the corridor experiment is a worked
              example, and it lives with the creative work.
            </p>
            <Link href={DEMO_HREF} prefetch={false} className="btn btn--secondary btn--sm">
              <span>See the corridor experiment</span>
              <Icon name="arrow-up-right" size={14} className="btn__icon" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
