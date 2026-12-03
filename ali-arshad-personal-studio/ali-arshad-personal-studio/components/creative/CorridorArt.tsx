type Props = {
  className?: string;
  /** Rendered as the accessible description when the art is not decorative. */
  title?: string;
};

/* The drawing is a true one-point perspective projection of the same corridor
   the WebGL scene builds, so the poster and the live demo read as one place. */
const VX = 320;
const VY = 140;
/** Near cross-section, deliberately larger than the frame so the walls bleed. */
const N_L = -150;
const N_R = 790;
const N_T = -72;
const N_B = 352;
/** Foreshortening constant: how fast the corridor converges on the eye point. */
const K = 9.4;

/** Cross-section rectangle at depth t ∈ [0, 1]. */
function rect(t: number) {
  const s = 1 / (1 + t * K);
  return {
    l: VX + (N_L - VX) * s,
    r: VX + (N_R - VX) * s,
    t: VY + (N_T - VY) * s,
    b: VY + (N_B - VY) * s,
    s,
  };
}

/** Quad spanning one surface of the shell between two depths. */
function surface(a: number, b: number, side: "left" | "right" | "floor" | "ceil") {
  const p = rect(a);
  const q = rect(b);
  const pts =
    side === "left"
      ? [[p.l, p.t], [p.l, p.b], [q.l, q.b], [q.l, q.t]]
      : side === "right"
        ? [[p.r, p.t], [p.r, p.b], [q.r, q.b], [q.r, q.t]]
        : side === "floor"
          ? [[p.l, p.b], [p.r, p.b], [q.r, q.b], [q.l, q.b]]
          : [[p.l, p.t], [p.r, p.t], [q.r, q.t], [q.l, q.t]];
  return pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
}

/** Where the coral run-light sits on a wall: just above the floor line. */
function runY(t: number) {
  const r = rect(t);
  return r.b - (r.b - r.t) * 0.155;
}

const RIBS = [0.16, 0.28, 0.4, 0.51, 0.61, 0.7, 0.78, 0.85, 0.905];
const LAMPS = [0.14, 0.33, 0.52, 0.68, 0.8, 0.88];
const FAR = 0.955;

/**
 * Static, dependency-free inline SVG of the studio corridor.
 *
 * It is the same geometry as the interactive scene — shell, structural ribs,
 * coral run-lights and one warm destination — drawn in true one-point
 * perspective so the still is a composition in its own right rather than a
 * placeholder. Used in three places:
 *  - the poster shown before anyone starts the interactive corridor,
 *  - the permanent fallback on mobile, reduced-motion, or WebGL-less devices,
 *  - the compact cross-link preview on the Web Development funnel.
 */
export function CorridorArt({ className, title }: Props) {
  const far = rect(FAR);

  return (
    <svg
      className={className}
      viewBox="0 0 640 280"
      preserveAspectRatio="xMidYMid slice"
      role={title ? "img" : "presentation"}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id="ca-wall-l" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0c121a" />
          <stop offset="100%" stopColor="#18212e" />
        </linearGradient>
        <linearGradient id="ca-wall-r" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#0c121a" />
          <stop offset="100%" stopColor="#18212e" />
        </linearGradient>
        <linearGradient id="ca-floor" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#090d13" />
          <stop offset="100%" stopColor="#141c26" />
        </linearGradient>
        <radialGradient id="ca-portal" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe8d6" stopOpacity="0.95" />
          <stop offset="32%" stopColor="#ffa078" stopOpacity="0.5" />
          <stop offset="68%" stopColor="#ff7a5c" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#ff7a5c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ca-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070a0f" stopOpacity="0.72" />
          <stop offset="45%" stopColor="#070a0f" stopOpacity="0" />
          <stop offset="100%" stopColor="#070a0f" stopOpacity="0.66" />
        </linearGradient>
      </defs>

      <rect width="640" height="280" fill="#070a0f" />

      {/* Shell */}
      <polygon points={surface(0, 1, "ceil")} fill="#070a10" />
      <polygon points={surface(0, 1, "floor")} fill="url(#ca-floor)" />
      <polygon points={surface(0, 1, "left")} fill="url(#ca-wall-l)" />
      <polygon points={surface(0, 1, "right")} fill="url(#ca-wall-r)" />

      {/* Coral run-lights: the two converging lines that carry the depth. */}
      {(["l", "r"] as const).map((side) => {
        const x0 = side === "l" ? rect(0).l : rect(0).r;
        const x1 = side === "l" ? rect(0.985).l : rect(0.985).r;
        return (
          <g key={side}>
            <line
              x1={x0}
              y1={runY(0)}
              x2={x1}
              y2={runY(0.985)}
              stroke="#ff7a5c"
              strokeOpacity="0.15"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <line
              x1={x0}
              y1={runY(0)}
              x2={x1}
              y2={runY(0.985)}
              stroke="#ffb495"
              strokeOpacity="0.9"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
        );
      })}

      {/* Structural ribs, one per bay. Every third is coral, as in the scene. */}
      {RIBS.map((t, i) => {
        const r = rect(t);
        const lit = i % 2 === 1;
        return (
          <rect
            key={t}
            x={r.l}
            y={r.t}
            width={r.r - r.l}
            height={r.b - r.t}
            fill="none"
            stroke={lit ? "#ff7a5c" : "#28364a"}
            strokeOpacity={lit ? 0.5 + (1 - t) * 0.3 : 0.32 + (1 - t) * 0.5}
            strokeWidth={Math.max(0.8, 7 * r.s)}
          />
        );
      })}

      {/* Ceiling lamps and the pools they throw on the floor. */}
      {LAMPS.map((t) => {
        const r = rect(t);
        const w = (r.r - r.l) * 0.26;
        const h = Math.max(1.2, 9 * r.s);
        return (
          <g key={`lamp${t}`}>
            <rect x={VX - w / 2} y={r.t} width={w} height={h} fill="#ffd9bd" fillOpacity="0.85" />
            <ellipse
              cx={VX}
              cy={r.b - h}
              rx={w * 0.95}
              ry={Math.max(1.5, 11 * r.s)}
              fill="#ffd9bd"
              fillOpacity="0.1"
            />
          </g>
        );
      })}

      {/* Destination */}
      <ellipse cx={VX} cy={VY} rx="190" ry="124" fill="url(#ca-portal)" />
      <rect
        x={far.l}
        y={far.t}
        width={far.r - far.l}
        height={far.b - far.t}
        fill="#ffeadb"
        fillOpacity="0.82"
      />

      {/* Atmospheric falloff top and bottom so the still sits in the page. */}
      <rect width="640" height="280" fill="url(#ca-haze)" />
    </svg>
  );
}
