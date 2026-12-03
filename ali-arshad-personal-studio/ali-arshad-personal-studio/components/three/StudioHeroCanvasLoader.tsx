"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";

const LazyStudioHeroCanvas = dynamic(() => import("@/components/three/StudioHeroCanvas"), {
  ssr: false,
  loading: () => null,
});

class WebGLErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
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

/**
 * Progressive-enhancement loader for the single Homepage Hero React Three Fiber element.
 * Mounts only after hydration on desktop viewports when WebGL is supported,
 * `prefers-reduced-motion: reduce` is NOT active, and the visitor has actually
 * engaged with the page. Falls back silently to the existing CSS
 * obsidian-and-coral `.hero__accent` backdrop.
 */
export function StudioHeroCanvasLoader() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wideEnough = window.matchMedia("(min-width: 1024px)").matches;
    if (reduceMotion || !wideEnough || !supportsWebGL()) return;

    let cancelled = false;
    let activated = false;

    const activate = () => {
      if (cancelled || activated) return;
      activated = true;
      window.removeEventListener("pointermove", activate);
      window.removeEventListener("scroll", activate);
      setEnabled(true);
    };

    const arm = () => {
      // Three.js is ~900KB. It loads on a genuine signal of engagement and on
      // nothing else: a visitor who reads the hero and leaves never pays for a
      // decorative accent. There is deliberately no timer here — a timeout is
      // not user intent, and the CSS `.hero__accent` backdrop already carries
      // the composition on its own.
      window.addEventListener("pointermove", activate, { once: true, passive: true });
      window.addEventListener("scroll", activate, { once: true, passive: true });
    };

    if (document.readyState === "complete") {
      arm();
    } else {
      window.addEventListener("load", arm, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", arm);
      window.removeEventListener("pointermove", activate);
      window.removeEventListener("scroll", activate);
    };
  }, []);

  if (!enabled) return null;

  return (
    <WebGLErrorBoundary>
      <LazyStudioHeroCanvas />
    </WebGLErrorBoundary>
  );
}
