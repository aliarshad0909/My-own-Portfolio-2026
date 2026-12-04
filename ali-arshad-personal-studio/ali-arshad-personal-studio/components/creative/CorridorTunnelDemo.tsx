"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { CorridorArt } from "@/components/creative/CorridorArt";
import { Icon } from "@/components/ui/Icon";
import type { CorridorPhase } from "@/components/creative/CorridorTunnelScene";

/** Seconds for one full traverse, entry to exit. */
const DURATION = 15;

const LazyScene = dynamic(() => import("@/components/creative/CorridorTunnelScene"), {
  ssr: false,
  loading: () => null,
});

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
 * Interactive studio demonstration: a lit corridor the visitor walks once,
 * from the mouth to a warm doorway at the far end.
 *
 * Deliberate constraints:
 *  - Nothing 3D is downloaded until the visitor presses "Enter the corridor",
 *    so the page costs the same as before for everyone who never starts it.
 *  - Pure primitive geometry: four planes for the shell plus ribs and lights.
 *    No GLB models, no textures, no video.
 *  - Rendering is suspended while paused, after the exit, and whenever the
 *    section is scrolled out of view, so it never burns a GPU offscreen.
 *  - Mobile widths, missing WebGL, a WebGL crash, and
 *    `prefers-reduced-motion: reduce` all fall back to the vector corridor,
 *    which is the same geometry drawn in one-point perspective.
 *  - Full keyboard operation; progress is announced politely, not continuously.
 */
export function CorridorTunnelDemo() {
  const [support, setSupport] = useState<Support>("checking");
  const [started, setStarted] = useState(false);
  const [phase, setPhase] = useState<CorridorPhase>("paused");
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  const progressRef = useRef(0);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wideEnough = window.matchMedia("(min-width: 768px)").matches;
    setSupport(reduceMotion || !wideEnough || !supportsWebGL() ? "unavailable" : "ok");
  }, []);

  // Suspend the render loop while the demo is off screen.
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !started) return;
    const observer = new IntersectionObserver(
      (entries) => setVisible(entries.some((e) => e.isIntersecting)),
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  const start = useCallback(() => {
    progressRef.current = 0;
    setProgress(0);
    setStarted(true);
    setPhase("running");
  }, []);

  const replay = useCallback(() => {
    progressRef.current = 0;
    setProgress(0);
    setPhase("running");
  }, []);

  const exit = useCallback(() => {
    setStarted(false);
    setPhase("paused");
    progressRef.current = 0;
    setProgress(0);
  }, []);

  const onFinish = useCallback(() => setPhase("finished"), []);
  const onFail = useCallback(() => setSupport("unavailable"), []);

  const effectivePhase: CorridorPhase = visible ? phase : "paused";
  const pct = Math.round(progress * 100);

  // Anything other than a confirmed-capable browser gets the still, and gets it
  // from the very first paint. `support` starts as "checking", so this is also
  // what the server renders: the launch control is never in the initial HTML,
  // and therefore never appears on a phone only to be removed on hydration.
  // No-JS visitors stay here too, which is correct — the walk needs JS.
  if (support !== "ok") {
    return (
      <div className="corridor-demo">
        <div className="corridor-demo__stage">
          <span className="corridor-demo__badge">Studio demo · static view</span>
          <CorridorArt
            className="corridor-demo__static"
            title="Studio concept artwork: a lit corridor in one-point perspective, with coral run-lights along the floor line and a warm doorway at the far end."
          />
        </div>
        <p className="fine-print">
          This is a still of the corridor, drawn as scalable vector artwork. The walk-through needs a desktop-width screen with WebGL, and it
          stays off whenever your system is set to reduce motion.
        </p>
      </div>
    );
  }

  return (
    <div className="corridor-demo">
      <div className="corridor-demo__stage" ref={stageRef}>
        <span className="corridor-demo__badge">Studio demo · built in code</span>

        {started ? (
          <SceneErrorBoundary onFail={onFail}>
            <LazyScene
              phase={effectivePhase}
              duration={DURATION}
              progressRef={progressRef}
              onProgress={setProgress}
              onFinish={onFinish}
            />
          </SceneErrorBoundary>
        ) : (
          <>
            <CorridorArt className="corridor-demo__static" />
            <div className="corridor-demo__launch">
              <div className="corridor-demo__launch-inner">
                <button type="button" className="btn btn--primary btn--md" onClick={start}>
                  <span>Enter the corridor</span>
                  <Icon name="play" size={16} className="btn__icon" />
                </button>
                <p className="corridor-demo__launch-note">
                  A {DURATION}-second walk to the far door, with pause, replay and exit once you are inside. Nothing 3D downloads until you
                  press this.
                </p>
              </div>
            </div>
          </>
        )}

        {started ? (
          <div className="corridor-demo__overlay">
            <span className="corridor-demo__stat">
              {phase === "finished" ? "Exit reached" : `Depth ${pct}%`}
            </span>
            <span
              className="corridor-demo__progress"
              role="progressbar"
              aria-label="Corridor depth travelled"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={pct}
            >
              <span className="corridor-demo__progress-fill" style={{ width: `${pct}%` }} />
            </span>
            <span className="corridor-demo__controls">
              {phase === "finished" ? (
                <button type="button" className="btn btn--secondary btn--sm" onClick={replay}>
                  <span>Travel again</span>
                  <Icon name="rotate-ccw" size={14} className="btn__icon" />
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={() => setPhase(phase === "running" ? "paused" : "running")}
                >
                  <span>{phase === "running" ? "Pause" : "Resume"}</span>
                </button>
              )}
              <button type="button" className="btn btn--ghost btn--sm" onClick={exit}>
                <span>Exit demo</span>
              </button>
            </span>
          </div>
        ) : null}
      </div>

      <p className="visually-hidden" aria-live="polite">
        {phase === "finished" ? "Corridor demonstration complete. You have reached the exit." : ""}
      </p>
    </div>
  );
}
