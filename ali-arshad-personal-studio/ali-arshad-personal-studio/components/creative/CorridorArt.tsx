type Props = {
  className?: string;
  /** Rendered as the accessible description when the art is not decorative. */
  title?: string;
};

const FRAMES = 9;
const CX = 320;
const CY = 180;
const W0 = 560;
const H0 = 300;

/**
 * Static, zero-byte inline SVG of the studio corridor concept.
 *
 * Used in three places so the idea always reads even without WebGL:
 *  - the poster shown before anyone starts the interactive corridor,
 *  - the permanent fallback on mobile, reduced-motion, or WebGL-less devices,
 *  - the compact cross-link preview on the Web Development funnel.
 */
export function CorridorArt({ className, title }: Props) {
  const frames = Array.from({ length: FRAMES }, (_, i) => {
    const t = i / (FRAMES - 1);
    // Non-linear scale reproduces true perspective foreshortening.
    const scale = 1 / (1 + t * 7.4);
    const w = W0 * scale;
    const h = H0 * scale;
    return {
      i,
      x: CX - w / 2,
      y: CY - h / 2,
      w,
      h,
      opacity: 0.1 + (1 - t) * 0.5,
      coral: i % 3 === 0,
    };
  });

  return (
    <svg
      className={className}
      viewBox="0 0 640 360"
      preserveAspectRatio="xMidYMid slice"
      role={title ? "img" : "presentation"}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <radialGradient id="corridor-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffb08f" stopOpacity="0.5" />
          <stop offset="45%" stopColor="#ff7a5c" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#ff7a5c" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="640" height="360" fill="#0a0e14" />
      <circle cx={CX} cy={CY} r="150" fill="url(#corridor-core)" />

      {/* Corner guides pull the eye toward the vanishing point. */}
      {[
        [40, 30],
        [600, 30],
        [600, 330],
        [40, 330],
      ].map(([x, y]) => (
        <line
          key={`${x}-${y}`}
          x1={x}
          y1={y}
          x2={CX}
          y2={CY}
          stroke="#94a3b8"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
      ))}

      {frames.map((f) => (
        <rect
          key={f.i}
          x={f.x}
          y={f.y}
          width={f.w}
          height={f.h}
          rx={10 * (f.w / W0) + 2}
          fill="none"
          stroke={f.coral ? "#ff7a5c" : "#b3bcc9"}
          strokeOpacity={f.opacity}
          strokeWidth={f.coral ? 1.6 : 1}
        />
      ))}

      <circle cx={CX} cy={CY} r="5" fill="#f5c451" fillOpacity="0.72" />
    </svg>
  );
}
