"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { TrackedLink } from "@/components/ui/TrackedLink";

const DIRECTIONS: { icon: IconName; label: string; detail: string; href: string }[] = [
  {
    icon: "code",
    label: "Software & AI",
    detail: "Web apps, automation and grounded AI agents",
    href: "/services/web-development",
  },
  {
    icon: "clapperboard",
    label: "Creative Production",
    detail: "Video, motion and scripted 3D",
    href: "/services/creative-production",
  },
  {
    icon: "trending",
    label: "Brand & Growth",
    detail: "Positioning, content and campaign coordination",
    href: "/services/branding",
  },
];

/**
 * Editorial plate: one large studio-created concept image, composed rather than
 * dropped in, with three concise routes into the work.
 *
 * Motion discipline:
 *  - The finished composition is what renders by default. The pre-reveal state
 *    is applied by script only, so no-JS, failed-hydration and
 *    `prefers-reduced-motion: reduce` visitors see the settled plate instead of
 *    a stuck or invisible one. A safety timer reveals it even if the observer
 *    never fires.
 *  - The reveal is a one-shot controlled zoom; the only continuous motion is a
 *    compositor-only coral light drift and a ±9px parallax that runs on
 *    pointer-capable widths while the plate is actually on screen.
 *  - The image is never composited on or cut out. A 3% overscan gives the
 *    parallax somewhere to travel without exposing a plate edge.
 */
export function EditorialFeature() {
  const plateRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const plate = plateRef.current;
    if (!plate) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    plate.dataset.motion = "armed";

    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      plate.dataset.motion = "revealed";
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          reveal();
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(plate);

    // If the observer never fires (zoomed-out viewport, odd container), the
    // plate must still end up in its finished state.
    const safety = window.setTimeout(reveal, 2200);

    return () => {
      observer.disconnect();
      window.clearTimeout(safety);
    };
  }, []);

  useEffect(() => {
    const plate = plateRef.current;
    const layer = parallaxRef.current;
    if (!plate || !layer) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 768px)").matches) return;

    let onScreen = false;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = plate.getBoundingClientRect();
      const span = window.innerHeight + rect.height;
      if (span <= 0) return;
      // -1 entering from below -> +1 leaving through the top.
      const progress = 1 - ((rect.top + rect.height) / span) * 2;
      layer.style.transform = `translate3d(0, ${(progress * 9).toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (!onScreen || frame) return;
      frame = window.requestAnimationFrame(update);
    };

    const observer2 = new IntersectionObserver((entries) => {
      onScreen = entries.some((e) => e.isIntersecting);
      if (onScreen) update();
    });
    observer2.observe(plate);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      observer2.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      layer.style.transform = "";
    };
  }, []);

  return (
    <section className="section section--surface editorial" aria-labelledby="editorial-title">
      <div className="container">
        {/* Plate and directions are one object: the image states what the
            studio builds, the rail attached to it says where to start. */}
        <figure className="editorial__figure">
          <div className="editorial__plate" ref={plateRef}>
            <div className="editorial__parallax" ref={parallaxRef}>
              <Image
                src="/images/editorial/what-we-build.webp"
                alt="Studio-created editorial concept: an anonymous seated figure holding an open newspaper whose headline reads WHAT WE BUILD."
                width={1672}
                height={941}
                sizes="(min-width: 1280px) 1180px, 96vw"
                className="editorial__img"
              />
            </div>
            <span className="editorial__grade" aria-hidden="true" />
            <span className="editorial__light" aria-hidden="true" />
            <span className="editorial__vignette" aria-hidden="true" />
            <span className="editorial__badge">Studio concept</span>
          </div>

          <figcaption className="editorial__rail">
            <div className="editorial__lede">
              <h2 className="section-title" id="editorial-title">
                What we build
              </h2>
              <p>Three directions. Start with whichever sits closest to the problem you have.</p>
              <p className="fine-print editorial__note">
                Anonymous model — not Ali Arshad, and not a client.
              </p>
            </div>

            <ul className="editorial__routes">
              {DIRECTIONS.map((d) => (
                <li key={d.label}>
                  <TrackedLink
                    href={d.href}
                    event="cta_click"
                    props={{ placement: "editorial-feature", label: d.label }}
                    className="editorial__route"
                  >
                    <Icon name={d.icon} size={18} className="editorial__route-icon" />
                    <span className="editorial__route-text">
                      <strong>{d.label}</strong>
                      <span>{d.detail}</span>
                    </span>
                    <Icon name="arrow-right" size={15} className="editorial__route-arrow" />
                  </TrackedLink>
                </li>
              ))}
            </ul>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
