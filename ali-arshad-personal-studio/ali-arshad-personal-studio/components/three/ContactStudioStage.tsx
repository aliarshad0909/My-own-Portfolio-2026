"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Component, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { STUDIO_AREAS, getStudioArea, type StudioArea } from "@/lib/contact-studio";
import type { ProjectedPoint, SceneCallbacks } from "@/components/three/ContactStudioScene";

const LazyScene = dynamic(() => import("@/components/three/ContactStudioScene"), {
  ssr: false,
  loading: () => null,
});

const STILL = {
  src: "/images/contact-studio/studio-overview.webp",
  width: 1763,
  height: 547,
  alt:
    "The studio: a project table and chairs in the foreground, a sourcing bench and shelving to the right, " +
    "a desk with three monitors under a slatted wall, a production set with camera and softbox, a compute rack " +
    "and an archive wall at the back.",
};

/** Smallest gap a marker keeps from the edge of the stage, in pixels. */
const EDGE_PAD = 26;
/** Height reserved at the top of the stage for the status line. */
const STATUS_BAND = 34;

class SceneErrorBoundary extends Component<{ children: ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

type Support = "checking" | "ok" | "unavailable";

/**
 * The explorable studio in the Contact hero.
 *
 * One 470 KB GLB of the studio, opened on the composed entrance view from the
 * scene manifest, with a labelled hotspot on each service area. Choosing one
 * eases the camera towards that area and shows its line of copy and the
 * matching service page; "Back to overview" returns to the wide shot.
 *
 * Deliberate constraints:
 *  - The heading, the lead and both calls to action are plain server-rendered
 *    HTML above this component; nothing here can delay or cover them.
 *  - The camera moves on a click, a tap or a key press and on nothing else:
 *    no scroll binding, no autoplay tour, no idle timer.
 *  - `prefers-reduced-motion: reduce` cuts straight to the new framing.
 *  - The render loop parks whenever the stage scrolls out of view.
 *  - Wide screens get markers pinned on the objects; narrow screens get the
 *    same six areas as a labelled row under the stage, where a thumb can
 *    reach them and nothing depends on hover.
 *  - Every area is a real button: focusable, named and visibly focused. A
 *    marker whose object has left the frame is pinned to the nearest edge
 *    rather than removed, so the tab order never shifts under the visitor.
 *  - Without WebGL, with JavaScript off, or if the model fails to load, the
 *    static studio render and the same six links are what everybody gets.
 */
export function ContactStudioStage() {
  const [support, setSupport] = useState<Support>("checking");
  const [loaded, setLoaded] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [compact, setCompact] = useState(false);
  const [maxDpr, setMaxDpr] = useState(1.5);
  const [inView, setInView] = useState(true);
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [foundNodes, setFoundNodes] = useState<string[] | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const markerRefs = useRef(new Map<string, HTMLLIElement>());
  const sizeRef = useRef({ width: 0, height: 0 });

  const activeArea = activeNode ? getStudioArea(activeNode) : undefined;

  // Capability checks run once, after hydration. `support` starts as "checking"
  // so the server and the first client paint both render the static studio.
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = window.matchMedia("(max-width: 639px)");
    const coarse = window.matchMedia("(pointer: coarse)");
    const syncMotion = () => setReduceMotion(motion.matches);
    const syncWidth = () => setCompact(narrow.matches);
    syncMotion();
    syncWidth();
    motion.addEventListener("change", syncMotion);
    narrow.addEventListener("change", syncWidth);
    setMaxDpr(coarse.matches ? 1.25 : 1.75);
    setSupport(supportsWebGL() ? "ok" : "unavailable");
    return () => {
      motion.removeEventListener("change", syncMotion);
      narrow.removeEventListener("change", syncWidth);
    };
  }, []);

  // Park the render loop while the stage is off screen.
  useEffect(() => {
    const el = stageRef.current;
    if (!el || support !== "ok") return;
    const observer = new IntersectionObserver((entries) => setInView(entries.some((e) => e.isIntersecting)), {
      threshold: 0.05,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [support]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => {
      sizeRef.current = { width: el.clientWidth, height: el.clientHeight };
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /** Moves the markers straight on the DOM — no React render per frame. */
  const placeMarkers = useCallback((points: ProjectedPoint[]) => {
    const { width, height } = sizeRef.current;
    // Keep markers clear of the status line across the top of the stage.
    const floor = Math.max(height, STATUS_BAND + 40);
    for (const point of points) {
      const el = markerRefs.current.get(point.node);
      if (!el) continue;
      // Clamp by the marker's own size so a long label never runs off the frame.
      const padX = Math.max(el.offsetWidth / 2 + 6, EDGE_PAD);
      const padY = Math.max(el.offsetHeight / 2 + 6, EDGE_PAD);
      const minY = STATUS_BAND + padY;
      const maxY = Math.max(floor - padY, minY);
      const x = Math.min(Math.max(point.x, padX), Math.max(width - padX, padX));
      const y = Math.min(Math.max(point.y, minY), maxY);
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      el.dataset.offscreen = point.visible ? "false" : "true";
    }
  }, []);

  const onFail = useCallback(() => setSupport("unavailable"), []);

  const callbacks = useRef<SceneCallbacks>({
    onAreasFound: () => {},
    onProjected: () => {},
    onReady: () => {},
    onFail: () => {},
  });
  // Written during render on purpose: the scene's own effects run before this
  // component's do, so an effect here would hand it a stale set of no-ops.
  callbacks.current = {
    onAreasFound: setFoundNodes,
    onProjected: placeMarkers,
    onReady: () => setLoaded(true),
    onFail,
  };

  const areas = useMemo(
    () => (foundNodes ? STUDIO_AREAS.filter((a) => foundNodes.includes(a.node)) : STUDIO_AREAS),
    [foundNodes],
  );

  const toggle = useCallback(
    (node: string) => setActiveNode((current) => (current === node ? null : node)),
    [],
  );

  // Escape returns to the overview, the same as the Back control.
  useEffect(() => {
    if (!activeNode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveNode(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeNode]);

  const interactive = support === "ok";

  const panel = (area: StudioArea) => (
    <div className="studio-panel">
      <h3 className="studio-panel__title">{area.label}</h3>
      <p className="studio-panel__text">{area.blurb}</p>
      <div className="studio-panel__actions">
        <Link href={area.href} prefetch={false} className="btn btn--secondary btn--sm">
          <span>{area.linkLabel}</span>
          <Icon name="arrow-right" size={15} />
        </Link>
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => setActiveNode(null)}>
          <Icon name="rotate-ccw" size={15} />
          <span>Back to overview</span>
        </button>
      </div>
    </div>
  );

  const areaName = (area: StudioArea) =>
    activeNode === area.node ? " — currently in view" : ` — move the camera here. ${area.blurb}`;

  return (
    <div className="studio-stage-wrap">
      <div className="studio-stage" ref={stageRef}>
        {/* The static render is the floor of this component: it is the server
            output, the no-JS view, the poster while the GLB downloads, and the
            permanent fallback when WebGL is missing or the model fails. */}
        <Image
          className={`studio-stage__still${interactive && loaded ? " is-hidden" : ""}`}
          src={STILL.src}
          alt={interactive ? "" : STILL.alt}
          aria-hidden={interactive ? true : undefined}
          width={STILL.width}
          height={STILL.height}
          sizes="(min-width: 1024px) 1200px, 100vw"
        />

        {interactive ? (
          <>
            {/* The canvas clears to an opaque colour, so until the model is in
                it would cover the poster with a flat black rectangle. It is
                mounted from the start — that is what downloads the GLB — but
                stays transparent until the load succeeds. */}
            <div className={`studio-stage__canvas${loaded ? " is-ready" : ""}`} aria-hidden={loaded ? undefined : true}>
              <SceneErrorBoundary onFail={onFail}>
                <LazyScene
                  activeNode={activeNode}
                  reduceMotion={reduceMotion}
                  maxDpr={maxDpr}
                  frameloop={inView ? "always" : "never"}
                  callbacks={callbacks}
                />
              </SceneErrorBoundary>
            </div>

            <p className="studio-stage__status" role="status">
              {loaded
                ? activeArea
                  ? `Viewing the ${activeArea.label.toLowerCase()}.`
                  : "Studio overview. Choose an area to move the camera."
                : "Loading the studio…"}
            </p>

            {/* Wide screens: markers pinned on the objects themselves. They
                have nowhere to sit until the model is measured, so they are
                not in the page — and not in the tab order — before that. */}
            {compact || !loaded ? null : (
              <>
                <ul className="studio-stage__hotspots" aria-label="Studio areas">
                  {areas.map((area) => (
                    <li
                      key={area.node}
                      className="studio-hotspot"
                      data-offscreen="true"
                      ref={(el) => {
                        if (el) markerRefs.current.set(area.node, el);
                        else markerRefs.current.delete(area.node);
                      }}
                    >
                      <button
                        type="button"
                        className="studio-hotspot__btn"
                        aria-pressed={activeNode === area.node}
                        onClick={() => toggle(area.node)}
                      >
                        <span className="studio-hotspot__dot" aria-hidden="true" />
                        <span className="studio-hotspot__label">{area.label}</span>
                        <span className="sr-only">{areaName(area)}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </>
        ) : (
          <ul className="studio-stage__links" aria-label="Studio areas">
            {STUDIO_AREAS.map((area) => (
              <li key={area.node}>
                <Link href={area.href} prefetch={false}>
                  <span>{area.label}</span>
                  <Icon name="arrow-right" size={14} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* The detail panel always sits under the stage, never over it, so a
          framed area is never hidden behind its own description. On narrow
          screens the area buttons move down here too, where a thumb reaches
          them and nothing depends on hover. */}
      {interactive ? (
        <div className="studio-stage__controls">
          {compact ? (
            <ul className="studio-stage__nav" aria-label="Studio areas">
              {areas.map((area) => (
                <li key={area.node}>
                  <button
                    type="button"
                    className="studio-nav__btn"
                    aria-pressed={activeNode === area.node}
                    disabled={!loaded}
                    onClick={() => toggle(area.node)}
                  >
                    <span className="studio-hotspot__dot" aria-hidden="true" />
                    <span>{area.label}</span>
                    <span className="sr-only">{areaName(area)}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
          {activeArea ? panel(activeArea) : null}
        </div>
      ) : null}
    </div>
  );
}
