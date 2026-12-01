import { CorridorTunnelDemo } from "@/components/creative/CorridorTunnelDemo";

type Props = {
  id?: string;
  surface?: boolean;
};

const NOTES: { term: string; detail: string }[] = [
  {
    term: "Geometry, not assets",
    detail:
      "Thirty nested frames are generated from one shared four-sided ring, so the whole corridor ships as a few lines of maths — no 3D model files, no textures, no video.",
  },
  {
    term: "A beginning and an end",
    detail:
      "The camera travels one way from the mouth of the corridor to a single warm exit marker, eases to a stop, and reports the depth travelled. It does not loop.",
  },
  {
    term: "It costs nothing unless used",
    detail:
      "The 3D runtime downloads only when you press start, the render loop halts while paused or scrolled away, and reduced-motion and non-WebGL visitors get static vector artwork instead.",
  },
];

/**
 * Creative Production showcase for the studio's interactive corridor
 * demonstration. Section copy is static and server-rendered; only the demo
 * itself is a client component.
 */
export function CorridorTunnelShowcase({ id = "interactive-corridor-demo", surface = false }: Props) {
  return (
    <section
      className={`section ${surface ? "section--surface" : ""}`.trim()}
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="container">
        <div className="section-head">
          <p className="eyebrow eyebrow--plain">Studio-Built Interactive Demonstration · WebGL</p>
          <h2 className="section-title" id={`${id}-title`}>
            Walk a perspective corridor built entirely in code
          </h2>
          <p className="section-sub">
            An original real-time demonstration from Ali Arshad Personal Studio: a deep corridor of nested geometric frames with restrained coral
            and amber light and a slow forward drift. It exists to show how an interactive sequence can carry a narrative beat on a normal web page
            without heavy downloads — press start, travel through once, and the page hands control straight back to you.
          </p>
        </div>

        <CorridorTunnelDemo />

        <dl className="corridor-demo__notes">
          {NOTES.map((n) => (
            <div key={n.term}>
              <dt>{n.term}</dt>
              <dd>{n.detail}</dd>
            </div>
          ))}
        </dl>

        <p className="fine-print" style={{ marginTop: "16px" }}>
          Disclosure: this corridor is a studio-created technical demonstration, not a client commission and not a licensed third-party scene. All
          geometry, motion, and lighting were written for this page.
        </p>
      </div>
    </section>
  );
}
