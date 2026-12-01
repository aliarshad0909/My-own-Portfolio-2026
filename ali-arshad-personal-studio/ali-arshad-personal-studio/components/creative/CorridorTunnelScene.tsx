"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/** Number of nested frames in the corridor. */
const FRAME_COUNT = 30;
/** World-space gap between consecutive frames. */
const SPACING = 2.6;
/** Camera z at the mouth of the corridor. */
const Z_START = 3.2;
/**
 * Camera z at the end of the journey. It deliberately stops a few frames short
 * of the last one so the closing image is still a corridor converging on the
 * exit light, rather than an empty void past the final frame.
 */
const Z_END = -(FRAME_COUNT - 5) * SPACING;
/** The warm marker that gives the corridor a visible far end. */
const Z_EXIT = -(FRAME_COUNT - 1) * SPACING - 1.4;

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
 * One square frame. A 4-segment ring geometry gives a clean square annulus for
 * almost no cost, so all thirty frames share a single buffer geometry.
 */
function useSquareRing(inner: number, outer: number) {
  return useMemo(() => {
    const geo = new THREE.RingGeometry(inner, outer, 4, 1);
    geo.rotateZ(Math.PI / 4);
    return geo;
  }, [inner, outer]);
}

function Corridor({ phase, duration, progressRef, onProgress, onFinish }: SceneProps) {
  const camera = useThree((s) => s.camera);
  const groupRef = useRef<THREE.Group>(null);
  const lastReport = useRef(-1);
  const finished = useRef(false);

  const ring = useSquareRing(2.02, 2.16);
  const ringThin = useSquareRing(2.66, 2.72);

  const frames = useMemo(
    () =>
      Array.from({ length: FRAME_COUNT }, (_, i) => ({
        z: -i * SPACING,
        // A bounded wave rather than an accumulating twist: the corridor stays
        // on-axis and reads as built, instead of spiralling away from the camera.
        rot: Math.sin(i * 0.42) * 0.065,
        accent: i % 4 === 0,
      })),
    [],
  );

  useFrame((_state, delta) => {
    if (phase === "running" && !finished.current) {
      const step = Math.min(delta, 0.05) / duration;
      progressRef.current = Math.min(1, progressRef.current + step);
    }

    const p = progressRef.current;
    // Ease-out so arrival at the exit settles instead of slamming to a stop.
    const eased = 1 - Math.pow(1 - p, 1.7);
    camera.position.z = Z_START + (Z_END - Z_START) * eased;
    camera.position.x = Math.sin(p * Math.PI * 2) * 0.07;
    camera.position.y = Math.sin(p * Math.PI * 3) * 0.045;
    camera.lookAt(0, 0, camera.position.z - 6);

    if (groupRef.current) {
      groupRef.current.rotation.z = p * 0.1;
    }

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
    <group ref={groupRef}>
      {frames.map((f) => (
        <group key={f.z} position={[0, 0, f.z]} rotation={[0, 0, f.rot]} scale={[1.3, 1, 1]}>
          <mesh geometry={ring}>
            <meshBasicMaterial
              color={f.accent ? "#ff7a5c" : "#8794a5"}
              transparent
              opacity={f.accent ? 0.78 : 0.42}
              side={THREE.DoubleSide}
            />
          </mesh>
          {f.accent ? (
            <mesh geometry={ringThin}>
              <meshBasicMaterial color="#f5c451" transparent opacity={0.22} side={THREE.DoubleSide} />
            </mesh>
          ) : null}
        </group>
      ))}

      {/* A single warm marker at the far end gives the corridor a visible exit. */}
      <mesh position={[0, 0, Z_EXIT]}>
        <circleGeometry args={[0.5, 32]} />
        <meshBasicMaterial color="#ffc9a8" transparent opacity={0.95} />
      </mesh>
      <mesh position={[0, 0, Z_EXIT - 0.1]}>
        <circleGeometry args={[1.05, 32]} />
        <meshBasicMaterial color="#ff7a5c" transparent opacity={0.22} />
      </mesh>
    </group>
  );
}

export default function CorridorTunnelScene(props: SceneProps) {
  return (
    <Canvas
      className="corridor-demo__canvas"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, Z_START], fov: 62, near: 0.1, far: 120 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      // Rendering stops dead when the demo is paused, finished, or scrolled away.
      frameloop={props.phase === "running" ? "always" : "demand"}
    >
      <fogExp2 attach="fog" args={["#0a0e14", 0.052]} />
      <Corridor {...props} />
    </Canvas>
  );
}
