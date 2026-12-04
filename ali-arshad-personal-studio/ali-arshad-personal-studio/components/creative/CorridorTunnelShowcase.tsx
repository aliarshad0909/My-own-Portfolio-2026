import { CorridorTunnelDemo } from "@/components/creative/CorridorTunnelDemo";

type Props = {
  id?: string;
  surface?: boolean;
};

const NOTES: { term: string; detail: string }[] = [
  {
    term: "Geometry, not assets",
    detail:
      "The shell is four planes. Everything else is a rib, a light strip or a lamp placed by a loop, so the whole corridor ships as a few lines of maths — no 3D model files, no textures, no video.",
  },
  {
    term: "A beginning and an end",
    detail:
      "The camera eases out of the mouth, walks the bays with a slight cadence, and settles short of the lit doorway so the closing frame still reads as depth. It does not loop.",
  },
  {
    term: "It costs nothing unless used",
    detail:
      "The 3D runtime downloads only once the walk is actually started, the render loop halts while paused or scrolled away, and reduced-motion, small-screen and non-WebGL visitors get the vector still instead — for them nothing 3D is ever fetched at all.",
  },
];

/**
 * Creative Production's one featured interactive experiment. Section copy is
 * static and server-rendered; only the demo itself is a client component, and
 * the implementation notes stay folded away until someone wants them.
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
          <p className="eyebrow eyebrow--plain">Featured interactive experiment · WebGL</p>
          <h2 className="section-title" id={`${id}-title`}>
            Walk a corridor built entirely in code
          </h2>
          {/* This copy must not promise a control. The demo below decides at
              runtime whether the walk-through is offered at all — it is held
              back on phones, without WebGL, and under reduced-motion — and it
              states its own terms there. */}
          <p className="section-sub">
            One studio experiment, kept separate from the client work above: a lit corridor with a door at the end, written as geometry rather
            than downloaded as a 3D scene, costing the page nothing until it is asked for.
          </p>
        </div>
      </div>

      <div className="container container--wide">
        <CorridorTunnelDemo />
      </div>

      <div className="container">
        <details className="disclosure corridor-demo__notes-wrap">
          <summary>How it is built, and what it costs the page</summary>
          <dl className="corridor-demo__notes">
            {NOTES.map((n) => (
              <div key={n.term}>
                <dt>{n.term}</dt>
                <dd>{n.detail}</dd>
              </div>
            ))}
          </dl>
          <p className="fine-print">
            Studio-created technical demonstration — not a client commission, and not a licensed third-party scene. All geometry, motion and
            lighting were written for this page.
          </p>
        </details>
      </div>
    </section>
  );
}
