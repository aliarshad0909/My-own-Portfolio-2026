"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { STUDIO_AREAS, STUDIO_BOUNDS, STUDIO_OVERVIEW } from "@/lib/contact-studio";

const MODEL_URL = "/models/contact-studio.glb";

/** Padding applied to the fit distance so a framed area never touches the edges. */
const FRAME_PADDING = 1.3;
/**
 * How much of a group's height the framing tries to fit, in metres. Several
 * groups run from the floor to the ceiling (the slatted wall behind the desk,
 * the archive wall), and fitting their full height would park the camera back
 * at the entrance. A person looking at a work area looks at this much of it.
 */
const FRAME_HEIGHT_CAP = 1.8;
/** Metres the camera may stand from what it is framing. */
const MIN_DISTANCE = 2.0;
const MAX_DISTANCE = 5.5;
/** Seconds a camera move takes. Reduced motion collapses it to an instant cut. */
const MOVE_SECONDS = 1.15;

/** Screen position of one hotspot marker, in CSS pixels within the canvas box. */
export type ProjectedPoint = { node: string; x: number; y: number; visible: boolean };

type Focus = { position: THREE.Vector3; target: THREE.Vector3 };
type Hotspot = { node: string; anchor: THREE.Vector3; focus: Focus };

const ROOM_MIN = new THREE.Vector3(...STUDIO_BOUNDS.min);
const ROOM_MAX = new THREE.Vector3(...STUDIO_BOUNDS.max);

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Horizontal FOV from the manifest → the vertical FOV three.js wants. */
function verticalFov(horizontalDeg: number, aspect: number) {
  const h = THREE.MathUtils.degToRad(horizontalDeg);
  return THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(h / 2) / Math.max(aspect, 0.001)));
}

/**
 * Where the camera stands to read one group.
 *
 * The group's bounding box is measured from the loaded GLB, so no coordinate is
 * written down anywhere: the camera backs off along the line from the overview
 * position to the box centre, far enough that the box fits the frame, then is
 * clamped inside the room so it can never end up behind a wall.
 */
function focusFor(box: THREE.Box3, vFovDeg: number, aspect: number): Focus {
  const centre = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());

  const vFov = THREE.MathUtils.degToRad(vFovDeg);
  const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);
  const fitHeight = Math.min(size.y, FRAME_HEIGHT_CAP) / 2 / Math.tan(vFov / 2);
  const fitWidth = Math.max(size.x, size.z) / 2 / Math.tan(hFov / 2);
  const distance = THREE.MathUtils.clamp(
    Math.max(fitHeight, fitWidth) * FRAME_PADDING + 0.6,
    MIN_DISTANCE,
    MAX_DISTANCE,
  );

  const overview = new THREE.Vector3(...STUDIO_OVERVIEW.position);
  const direction = overview.clone().sub(centre);
  direction.y = 0;
  if (direction.lengthSq() < 0.0001) direction.set(0, 0, 1);
  direction.normalize();

  // Look at the working height of the area, not the middle of a wall that
  // happens to reach the ceiling.
  const target = new THREE.Vector3(centre.x, Math.min(centre.y, box.min.y + 1.25), centre.z);

  const position = centre.clone().addScaledVector(direction, distance);
  position.y = THREE.MathUtils.clamp(target.y + 0.55, 1.1, 2.3);

  position.x = THREE.MathUtils.clamp(position.x, ROOM_MIN.x + 0.6, ROOM_MAX.x - 0.6);
  position.z = THREE.MathUtils.clamp(position.z, ROOM_MIN.z + 0.6, ROOM_MAX.z + 2.2);
  position.y = THREE.MathUtils.clamp(position.y, 0.9, ROOM_MAX.y - 0.5);

  return { position, target };
}

/**
 * Where the hotspot marker is pinned: on the group, at about two thirds of its
 * height. Pinning to the top of the box instead would stack every marker just
 * under the ceiling, because the tall units all reach it.
 */
function anchorFor(box: THREE.Box3) {
  const centre = box.getCenter(new THREE.Vector3());
  const y = Math.min(box.min.y + (box.max.y - box.min.y) * 0.66, ROOM_MAX.y - 0.35);
  return new THREE.Vector3(centre.x, y, centre.z);
}

type StudioProps = {
  activeNode: string | null;
  reduceMotion: boolean;
  callbacks: React.RefObject<SceneCallbacks>;
};

function Studio({ activeNode, reduceMotion, callbacks }: StudioProps) {
  const { camera, size, scene: rootScene } = useThree();
  const [model, setModel] = useState<THREE.Group | null>(null);
  const hotspotsRef = useRef<Hotspot[]>([]);

  const overviewFocus = useMemo<Focus>(
    () => ({
      position: new THREE.Vector3(...STUDIO_OVERVIEW.position),
      target: new THREE.Vector3(...STUDIO_OVERVIEW.target),
    }),
    [],
  );

  const travel = useRef({
    from: { position: overviewFocus.position.clone(), target: overviewFocus.target.clone() },
    to: { position: overviewFocus.position.clone(), target: overviewFocus.target.clone() },
    t: 1,
  });
  const current = useRef({
    position: overviewFocus.position.clone(),
    target: overviewFocus.target.clone(),
  });

  // Load the GLB once. No drei here: the loader comes from three's own addons.
  useEffect(() => {
    let cancelled = false;
    new GLTFLoader().load(
      MODEL_URL,
      (gltf) => {
        if (cancelled) return;
        gltf.scene.traverse((child) => {
          const mesh = child as THREE.Mesh;
          if (mesh.isMesh) mesh.frustumCulled = true;
        });
        setModel(gltf.scene);
        callbacks.current?.onReady();
      },
      undefined,
      () => {
        if (!cancelled) callbacks.current?.onFail();
      },
    );
    return () => {
      cancelled = true;
    };
  }, [callbacks]);

  // Release the model's own geometry and materials on unmount.
  useEffect(() => {
    if (!model) return;
    return () => {
      model.traverse((child) => {
        const mesh = child as THREE.Mesh;
        if (!mesh.isMesh) return;
        mesh.geometry?.dispose();
        const material = mesh.material;
        if (Array.isArray(material)) material.forEach((m) => m.dispose());
        else material?.dispose();
      });
    };
  }, [model]);

  const aspect = size.width / Math.max(size.height, 1);

  // Hotspot anchors and focus cameras, measured from the loaded groups themselves.
  useEffect(() => {
    if (!model) return;
    const vFov = verticalFov(STUDIO_OVERVIEW.horizontalFovDeg, aspect);
    const next: Hotspot[] = [];
    for (const area of STUDIO_AREAS) {
      const group = model.getObjectByName(area.focusNode ?? area.node);
      if (!group) continue;
      const box = new THREE.Box3().setFromObject(group);
      if (box.isEmpty()) continue;
      next.push({ node: area.node, anchor: anchorFor(box), focus: focusFor(box, vFov, aspect) });
    }
    hotspotsRef.current = next;
    callbacks.current?.onAreasFound(next.map((h) => h.node));
  }, [model, aspect, callbacks]);

  // Keep the camera honest about the manifest's horizontal framing at any aspect.
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    cam.fov = verticalFov(STUDIO_OVERVIEW.horizontalFovDeg, aspect);
    cam.updateProjectionMatrix();
  }, [camera, aspect]);

  // A new selection starts a move from wherever the camera happens to be.
  useEffect(() => {
    const destination =
      (activeNode && hotspotsRef.current.find((h) => h.node === activeNode)?.focus) || overviewFocus;
    travel.current = {
      from: { position: current.current.position.clone(), target: current.current.target.clone() },
      to: { position: destination.position.clone(), target: destination.target.clone() },
      t: reduceMotion ? 1 : 0,
    };
    if (reduceMotion) {
      current.current.position.copy(destination.position);
      current.current.target.copy(destination.target);
    }
  }, [activeNode, overviewFocus, reduceMotion, model]);

  const lastProjected = useRef<ProjectedPoint[]>([]);
  const sinceProject = useRef(0);

  useFrame((_state, delta) => {
    const dt = Math.min(delta, 0.05);
    const trip = travel.current;
    if (trip.t < 1) {
      trip.t = Math.min(1, trip.t + dt / MOVE_SECONDS);
      const k = easeInOut(trip.t);
      current.current.position.lerpVectors(trip.from.position, trip.to.position, k);
      current.current.target.lerpVectors(trip.from.target, trip.to.target, k);
    }
    camera.position.copy(current.current.position);
    camera.lookAt(current.current.target);

    // Markers are repositioned at ~30 Hz; the DOM does not need 60.
    sinceProject.current += dt;
    if (sinceProject.current < 0.033) return;
    sinceProject.current = 0;

    const halfW = size.width / 2;
    const halfH = size.height / 2;
    const next = hotspotsRef.current.map((hotspot) => {
      const v = hotspot.anchor.clone().project(camera);
      // Behind the camera, `project` mirrors the point; flip it back so the
      // marker is pushed towards the edge it actually lies past.
      const behind = v.z >= 1;
      const nx = behind ? -v.x : v.x;
      const ny = behind ? -v.y : v.y;
      return {
        node: hotspot.node,
        x: (nx + 1) * halfW,
        y: (-ny + 1) * halfH,
        visible: !behind && nx > -1 && nx < 1 && ny > -1 && ny < 1,
      };
    });
    const previous = lastProjected.current;
    const moved =
      previous.length !== next.length ||
      next.some((p, i) => {
        const q = previous[i];
        return !q || q.visible !== p.visible || Math.abs(q.x - p.x) > 0.5 || Math.abs(q.y - p.y) > 0.5;
      });
    if (moved) {
      lastProjected.current = next;
      callbacks.current?.onProjected(next);
    }
  });

  // A little depth haze keeps the far wall from competing with the foreground.
  useEffect(() => {
    rootScene.fog = new THREE.Fog("#0b0608", 12, 28);
    return () => {
      rootScene.fog = null;
    };
  }, [rootScene]);

  if (!model) return null;
  return <primitive object={model} />;
}

export type SceneCallbacks = {
  /** GLB group names actually present in the file, in STUDIO_AREAS order. */
  onAreasFound: (nodes: string[]) => void;
  /** Imperative: moves the overlay markers without re-rendering React. */
  onProjected: (points: ProjectedPoint[]) => void;
  onReady: () => void;
  onFail: () => void;
};

export type ContactStudioSceneProps = {
  activeNode: string | null;
  reduceMotion: boolean;
  /** Pixel-ratio ceiling; lowered on phones. */
  maxDpr: number;
  /** "never" parks the render loop while the hero is off screen. */
  frameloop: "always" | "never";
  callbacks: React.RefObject<SceneCallbacks>;
};

/**
 * The studio itself: one GLB, four lights, and a camera that only ever moves
 * because somebody asked it to.
 *
 * Nothing here runs on a timer and nothing listens to scroll. The camera holds
 * the manifest's recommended entrance view until a hotspot is chosen, then eases
 * to a position measured from that group's own bounding box.
 */
export default function ContactStudioScene({
  activeNode,
  reduceMotion,
  maxDpr,
  frameloop,
  callbacks,
}: ContactStudioSceneProps) {
  return (
    <Canvas
      dpr={[1, maxDpr]}
      camera={{ position: [...STUDIO_OVERVIEW.position], fov: 55, near: 0.1, far: 60 }}
      gl={{ antialias: true, powerPreference: "low-power" }}
      frameloop={frameloop}
      onCreated={({ gl }) => {
        gl.setClearColor("#0b0608", 1);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.15;
      }}
    >
      {/* Warm ceiling wash, one coral key off the track lights, one cool fill. */}
      <ambientLight intensity={0.85} color="#ffd9c4" />
      <hemisphereLight args={["#ffbfa3", "#20121a", 0.55]} />
      <directionalLight position={[2.5, 6, 2]} intensity={1.25} color="#ffb48f" />
      <directionalLight position={[-4, 3.5, -6]} intensity={0.45} color="#9fb4d0" />
      <Studio activeNode={activeNode} reduceMotion={reduceMotion} callbacks={callbacks} />
    </Canvas>
  );
}
