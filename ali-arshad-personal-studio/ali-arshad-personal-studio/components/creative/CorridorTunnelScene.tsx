"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/* ── Corridor dimensions, in metres ──────────────────────────────────────── */

/** Half-width of the corridor: the walls stand at x = ±HALF_W. */
const HALF_W = 3.4;
/** Half-height: floor at -HALF_H, ceiling at +HALF_H, eyeline at 0. */
const HALF_H = 2.0;
/** Structural bays. Each bay carries one rib; every third bay is lit. */
const BAYS = 26;
/** Depth of one bay. */
const BAY = 3;
/** Total run of the shell, with a little overhang behind the camera. */
const RUN = BAYS * BAY + 12;
/** Centre of the shell, so one plane covers the whole run. */
const RUN_MID = -BAYS * BAY * 0.5 + 3;

/** Camera z at the mouth of the corridor, just outside the first rib. */
const Z_START = 5.5;
/** Where the walk ends: short of the portal, so the last frame is still depth. */
const Z_END = -(BAYS - 5) * BAY;
/** The lit doorway that gives the corridor a destination. */
const Z_PORTAL = -(BAYS - 1) * BAY;

/* ── Palette: obsidian shell, coral run-lights, one amber destination ────── */

const C_FLOOR = "#0e151d";
const C_CEIL = "#0c1119";
const C_WALL = "#141d29";
const C_RIB = "#2a3747";
const C_RIB_LIT = "#ff7a5c";
const C_RUN = "#ff7a5c";
const C_LAMP = "#ffd9bd";
const C_FOG = "#070a0f";

export type CorridorPhase = "running" | "paused" | "finished";

type SceneProps = {
  phase: CorridorPhase;
  /** Seconds the full traverse takes from entry to exit. */
  duration: number;
  /** 0 → 1 travel position, owned by the parent so the UI can read it. */
  progressRef: React.MutableRefObject<number>;
  onProgress: (value: number) => void;
  onFinish: () => void;
};

/**
 * A rectangular annulus — the structural rib that rings the corridor at each
 * bay. Built from a 4-segment ring so every rib shares one buffer geometry.
 */
function useRib(inner: number, outer: number) {
  return useMemo(() => {
    const geo = new THREE.RingGeometry(inner, outer, 4, 1);
    geo.rotateZ(Math.PI / 4);
    return geo;
  }, [inner, outer]);
}

/** Flat, unlit surface that still takes the scene fog. Cheap and predictable. */
function Surface({
  color,
  opacity = 1,
  blending,
  fog = true,
}: {
  color: string;
  opacity?: number;
  blending?: THREE.Blending;
  fog?: boolean;
}) {
  return (
    <meshBasicMaterial
      color={color}
      transparent={opacity < 1}
      opacity={opacity}
      blending={blending}
      side={THREE.DoubleSide}
      depthWrite={opacity >= 1}
      fog={fog}
      toneMapped={false}
    />
  );
}

function Corridor({ phase, duration, progressRef, onProgress, onFinish }: SceneProps) {
  const camera = useThree((s) => s.camera);
  const lastReport = useRef(-1);
  const finished = useRef(false);

  // Half-diagonal for a 4-segment ring: half-side = r / √2.
  const ribOuter = HALF_H * Math.SQRT2;
  const ribInner = (HALF_H - 0.11) * Math.SQRT2;
  const rib = useRib(ribInner, ribOuter);

  const bays = useMemo(
    () =>
      Array.from({ length: BAYS }, (_, i) => ({
        z: -i * BAY,
        /** Every fourth bay carries a ceiling lamp and a coral seam. */
        lit: i % 4 === 1,
      })),
    [],
  );

  useFrame((_state, delta) => {
    if (phase === "running" && !finished.current) {
      const step = Math.min(delta, 0.05) / duration;
      progressRef.current = Math.min(1, progressRef.current + step);
    }

    const p = progressRef.current;
    // Ease out of the start and into the exit, so neither end slams.
    const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    camera.position.z = Z_START + (Z_END - Z_START) * eased;

    // A walking cadence: a small vertical bob, a slower lateral sway, and a
    // touch of roll. All bounded, so the corridor never tips off-axis.
    const walk = eased * BAYS * 1.15;
    camera.position.y = Math.sin(walk * Math.PI) * 0.055;
    camera.position.x = Math.sin(walk * Math.PI * 0.37) * 0.16;
    camera.rotation.z = Math.sin(walk * Math.PI * 0.37 + 1.2) * 0.006;
    camera.lookAt(0, 0, camera.position.z - 8);

    const bucket = Math.round(p * 100);
    if (bucket !== lastReport.current) {
      lastReport.current = bucket;
      onProgress(p);
    }

    if (p >= 1 && !finished.current) {
      finished.current = true;
      onFinish();
    }
    if (p < 1) finished.current = false;
  });

  return (
    <group>
      {/* ── Shell: four long planes carry the whole corridor for four draws ── */}
      <mesh position={[0, -HALF_H, RUN_MID]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[HALF_W * 2, RUN]} />
        <Surface color={C_FLOOR} />
      </mesh>
      <mesh position={[0, HALF_H, RUN_MID]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[HALF_W * 2, RUN]} />
        <Surface color={C_CEIL} />
      </mesh>
      <mesh position={[-HALF_W, 0, RUN_MID]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[RUN, HALF_H * 2]} />
        <Surface color={C_WALL} />
      </mesh>
      <mesh position={[HALF_W, 0, RUN_MID]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[RUN, HALF_H * 2]} />
        <Surface color={C_WALL} />
      </mesh>

      {/* ── Continuous coral run-lights where the walls meet the floor. The
             strongest single depth cue in the scene: two converging lines. ── */}
      {[-1, 1].map((side) => (
        <group key={`run${side}`}>
          <mesh position={[side * (HALF_W - 0.02), -HALF_H + 0.34, RUN_MID]} rotation={[0, -side * Math.PI / 2, 0]}>
            <planeGeometry args={[RUN, 0.07]} />
            <Surface color={C_RUN} opacity={0.85} blending={THREE.AdditiveBlending} />
          </mesh>
          {/* Spill onto the floor, so the light looks like it lands somewhere. */}
          <mesh position={[side * (HALF_W - 0.55), -HALF_H + 0.012, RUN_MID]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.3, RUN]} />
            <Surface color={C_RUN} opacity={0.1} blending={THREE.AdditiveBlending} />
          </mesh>
        </group>
      ))}

      {/* ── Bays: a structural rib each, a ceiling lamp and its floor pool
             every third one. This is the rhythm you feel as you move. ── */}
      {bays.map((b) => (
        <group key={b.z}>
          <mesh geometry={rib} position={[0, 0, b.z]} scale={[HALF_W / HALF_H, 1, 1]}>
            <Surface color={b.lit ? C_RIB_LIT : C_RIB} opacity={b.lit ? 0.55 : 0.6} />
          </mesh>

          {b.lit ? (
            <>
              <mesh position={[0, HALF_H - 0.015, b.z]} rotation={[Math.PI / 2, 0, 0]}>
                <planeGeometry args={[2.6, 0.34]} />
                <Surface color={C_LAMP} opacity={0.92} blending={THREE.AdditiveBlending} />
              </mesh>
              <mesh position={[0, -HALF_H + 0.014, b.z]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[4.2, 2.4]} />
                <Surface color={C_LAMP} opacity={0.1} blending={THREE.AdditiveBlending} />
              </mesh>
            </>
          ) : null}
        </group>
      ))}

      {/* ── Destination: a warm doorway that reads through the fog. ── */}
      <group position={[0, 0, Z_PORTAL]}>
        <mesh>
          <planeGeometry args={[HALF_W * 1.5, HALF_H * 1.55]} />
          <Surface color="#ffe2cc" opacity={0.95} fog={false} />
        </mesh>
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[HALF_W * 2.4, HALF_H * 2.3]} />
          <Surface color={C_RUN} opacity={0.3} blending={THREE.AdditiveBlending} fog={false} />
        </mesh>
        <mesh position={[0, 0, 0.04]}>
          <planeGeometry args={[HALF_W * 4, HALF_H * 3.6]} />
          <Surface color={C_RUN} opacity={0.12} blending={THREE.AdditiveBlending} fog={false} />
        </mesh>
      </group>
    </group>
  );
}

export default function CorridorTunnelScene(props: SceneProps) {
  return (
    <Canvas
      className="corridor-demo__canvas"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, Z_START], fov: 68, near: 0.1, far: 160 }}
      gl={{ alpha: false, antialias: true, powerPreference: "low-power" }}
      // Rendering stops dead when the demo is paused, finished, or scrolled away.
      frameloop={props.phase === "running" ? "always" : "demand"}
    >
      <color attach="background" args={[C_FOG]} />
      <fogExp2 attach="fog" args={[C_FOG, 0.027]} />
      <Corridor {...props} />
    </Canvas>
  );
}
