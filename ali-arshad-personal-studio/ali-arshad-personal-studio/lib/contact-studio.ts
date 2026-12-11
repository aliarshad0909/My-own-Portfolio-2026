import { GPU_COMPUTE_PATH } from "@/lib/gpu-compute";

/**
 * The explorable studio scene shown in the Contact hero.
 *
 * The geometry itself lives in `public/models/contact-studio.glb` (Sculta 0.4.6
 * export, 470 KB, 85 meshes, no textures). Everything below is addressed by the
 * group node names the GLB actually carries — `contact-studio.manifest.json`
 * lists them under `service_areas` — so no coordinate is written down here.
 * Focus positions are derived at runtime from each group's real bounding box,
 * which means the scene can be re-exported without touching this file.
 */

/** Room bounds from the manifest (`overall_bounds_glb`), in metres, glTF Y-up. */
export const STUDIO_BOUNDS = {
  min: [-6.2, -0.1, -10.2] as const,
  max: [6.2, 3.75, 1.6] as const,
};

/**
 * The composed opening shot. Straight from the manifest's `recommended_camera`:
 * an eye-level entrance view whose left third falls on the plain west wall and
 * open floor, leaving that side of the frame free for the heading and buttons.
 */
export const STUDIO_OVERVIEW = {
  position: [-1.6, 1.6, 1.0] as const,
  target: [2.4, 1.15, -7.5] as const,
  /** Manifest value is a 74° horizontal FOV at 2.4:1; converted per aspect at runtime. */
  horizontalFovDeg: 74,
};

export type StudioArea = {
  /** The GLB group node this hotspot stands for. Must match a node name in the file. */
  node: string;
  /**
   * A single part of that group to frame instead of the whole thing, for a
   * group whose members sit far apart: framing the group's bounding box would
   * then point the camera at the empty space between them.
   */
  focusNode?: string;
  /** Short label shown on the hotspot and in the detail panel. */
  label: string;
  /** One line on what the area is, for the detail panel and the screen-reader name. */
  blurb: string;
  /** The matching service page already on the site. */
  href: string;
  /** Link text for that page. */
  linkLabel: string;
};

/**
 * Hotspots, in the order they are reached walking in from the entrance.
 * Every `node` is a top-level group in the GLB; every `href` is a route that
 * already exists on this site.
 */
export const STUDIO_AREAS: StudioArea[] = [
  {
    node: "project_table",
    label: "Project table",
    blurb: "Where a brief gets shaped: scope, sequence and what phase one should actually contain.",
    href: "/project-planner",
    linkLabel: "Open the Visual Project Planner",
  },
  {
    node: "product_sourcing",
    label: "Sourcing bench",
    blurb: "Samples, specs and supplier comparisons for products being made or imported.",
    href: "/services/global-sourcing",
    linkLabel: "Global Sourcing & Supply Chain",
  },
  {
    node: "software_ai",
    label: "Software & AI desk",
    blurb: "Websites, dashboards and business applications, plus the automations that run behind them.",
    href: "/services/web-development",
    linkLabel: "Web & Application Development",
  },
  {
    node: "creative_production",
    label: "Production set",
    blurb: "Product visualisation, video and motion: the camera, the sweep and the lighting rig.",
    href: "/services/creative-production",
    linkLabel: "Creative Production",
  },
  {
    node: "compute",
    // The group also holds the workstation tower across the room; the rack is
    // the thing worth looking at.
    focusNode: "compute_rack",
    label: "Compute rack",
    blurb: "The single-host GPU and Linux machines that render, train and batch-process.",
    href: GPU_COMPUTE_PATH,
    linkLabel: "GPU & Linux Compute",
  },
  {
    node: "resource_library",
    label: "Resource library",
    blurb: "Archived project files, footage and reference — and the written guides drawn from them.",
    href: "/resources",
    linkLabel: "Studio Resources",
  },
];

/** Lookup by GLB node name. */
export const getStudioArea = (node: string) => STUDIO_AREAS.find((a) => a.node === node);
