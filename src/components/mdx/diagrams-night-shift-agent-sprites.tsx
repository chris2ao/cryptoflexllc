/**
 * "My AI Agents Have Beds Now" diagrams: how a status on the Mac becomes a
 * figure in a pixel-art office, and the four phases that stop a figure from
 * teleporting. Base styles are the finished picture; motion only attaches
 * when the reader has not asked for reduced motion.
 */

import { DiagramLightbox } from "./diagram-lightbox";
import {
  DIAGRAM_ACCENTS,
  EditorialFrame,
  FlowLine,
  NodePanel,
  SectionLabel,
  type DiagramAccent,
} from "./diagram-editorial";
import { MotionStyle, Pulse, motionCss, type Anim } from "./diagram-hermes-deployment-motion";
import { routeFrames, type DiagramProps } from "./diagram-local-ai-kit";

/** Full strength between `from` and `to` percent of the loop, dimmed otherwise. */
function spotlight(name: string, from: number, to: number, lo = 0.55): Anim {
  const lead =
    from <= 0
      ? `0%,${to}% { opacity: 1; }`
      : `0%,${from - 1}% { opacity: ${lo}; } ${from + 1}%,${to}% { opacity: 1; }`;
  const tail = to + 2 >= 100 ? `100% { opacity: ${lo}; }` : `${to + 2}%,100% { opacity: ${lo}; }`;
  return { name, frames: `@keyframes ${name} { ${lead} ${tail} }` };
}

/** A moving dot's keyframes: hidden whenever it is not travelling. */
function route(name: string, at: number, span: number, points: [number, number][]): Anim {
  return { name, frames: routeFrames(name, at, span, points), base: "opacity: 0;" };
}

/* ------------------------------------------------------------------ */
/* 1. From agent to armchair                                           */
/* ------------------------------------------------------------------ */

const MODE_CARDS = [
  { mode: "work", place: "At the desk", why: ["a chat moved,", "or a job runs"], accent: "emerald" },
  { mode: "idle", place: "Comfy chair", why: ["quiet, worked", "within 3 hours"], accent: "cyan" },
  { mode: "sleep", place: "In bed", why: ["quiet for over", "3 hours"], accent: "violet" },
  { mode: "away", place: "Lights off", why: ["nothing of it", "is running"], accent: "muted" },
  { mode: "unknown", place: "Question mark", why: ["the page", "cannot tell"], accent: "amber" },
] as const;

const PULSE_FOR_MODE = ["emerald", "cyan", "violet", "primary", "amber"] as const;

const MODE_W = 156;
const MODE_Y = 214;
const MODE_H = 116;
const modeX = (i: number) => 24 + i * 169;
const modeCx = (i: number) => modeX(i) + MODE_W / 2;

const FAN_OUT_Y = 196;
const FAN_IN_Y = 352;
const MODE_OF_CX = 738;
const ENGINE_CX = 276;
const slotStart = (i: number) => i * 20;

const FLOW_CSS = motionCss(
  22,
  MODE_CARDS.flatMap((_, i) => {
    const s = slotStart(i);
    const cx = modeCx(i);
    return [
      route(`nsas-f-a${i}`, s + 0.5, 2.5, [[62, 0]]),
      route(`nsas-f-b${i}`, s + 4, 2.5, [[62, 0]]),
      route(`nsas-f-c${i}`, s + 7.5, 4, [
        [0, FAN_OUT_Y - 170],
        [cx - MODE_OF_CX, FAN_OUT_Y - 170],
        [cx - MODE_OF_CX, MODE_Y - 170],
      ]),
      spotlight(`nsas-f-m${i}`, s + 12, s + 19.5),
      route(`nsas-f-d${i}`, s + 12.5, 4, [
        [0, FAN_IN_Y - (MODE_Y + MODE_H)],
        [ENGINE_CX - cx, FAN_IN_Y - (MODE_Y + MODE_H)],
        [ENGINE_CX - cx, 372 - (MODE_Y + MODE_H)],
      ]),
      route(`nsas-f-e${i}`, s + 17, 1.5, [[68, 0]]),
    ];
  })
);

export function NightShiftModePipelineDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "A collector on the Mac looks every 3 seconds, the page asks every 5, and modeOf picks one of five modes. The engine then moves the figure, and the canvas repaints only when something you can see has changed."
      }
    >
      <EditorialFrame
        id="nsas-flow"
        w={880}
        h={520}
        eyebrow="From Agent to Armchair"
        chips={[
          { label: "5 modes", accent: "primary" },
          { label: "live data", accent: "emerald" },
        ]}
        footerRight="Status in, pixels out"
      >
        <MotionStyle css={FLOW_CSS} />

        <NodePanel x={24} y={66} w={236} h={104} accent="cyan" title="Collector" sub={["on the Mac, looks", "every 3 seconds"]} titleSize={19} subSize={13} />
        <FlowLine id="nsas-flow" d="M260,118 L320,118" accent="cyan" width={2} />
        <NodePanel x={322} y={66} w={236} h={104} accent="cyan" title="The page" sub={["asks for the answer", "every 5 seconds"]} titleSize={19} subSize={13} />
        <FlowLine id="nsas-flow" d="M558,118 L618,118" accent="cyan" width={2} />
        <NodePanel x={620} y={66} w={236} h={104} accent="primary" emphasis title="modeOf()" sub={["one small function", "picks one mode"]} titleSize={19} subSize={13} />

        {/* Fan out: one trunk, five stubs */}
        <FlowLine id="nsas-flow" d={`M${MODE_OF_CX},170 L${MODE_OF_CX},${FAN_OUT_Y}`} accent="primary" arrow={false} />
        <FlowLine id="nsas-flow" d={`M${modeCx(0)},${FAN_OUT_Y} L${modeCx(4)},${FAN_OUT_Y}`} accent="primary" arrow={false} />
        {MODE_CARDS.map((card, i) => (
          <FlowLine key={card.mode} id="nsas-flow" d={`M${modeCx(i)},${FAN_OUT_Y} L${modeCx(i)},${MODE_Y - 1}`} accent="primary" />
        ))}

        {MODE_CARDS.map((card, i) => {
          const a = DIAGRAM_ACCENTS[card.accent];
          const cx = modeCx(i);
          return (
            <g key={card.mode} className={`nsas-f-m${i}`}>
              <NodePanel x={modeX(i)} y={MODE_Y} w={MODE_W} h={MODE_H} accent={card.accent} title="" titleSize={1} />
              <text x={cx} y={MODE_Y + 30} textAnchor="middle" className={`${a.text} font-mono font-bold`} style={{ fontSize: 19 }}>
                {card.mode}
              </text>
              <text x={cx} y={MODE_Y + 56} textAnchor="middle" className="fill-foreground font-heading font-semibold" style={{ fontSize: 17 }}>
                {card.place}
              </text>
              <line x1={modeX(i) + 16} y1={MODE_Y + 68} x2={modeX(i) + MODE_W - 16} y2={MODE_Y + 68} className={a.strokeSoft} strokeWidth="1" />
              {card.why.map((line, row) => (
                <text key={line} x={cx} y={MODE_Y + 88 + row * 17} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 13 }}>
                  {line}
                </text>
              ))}
            </g>
          );
        })}

        {/* Fan in: five stubs, one trunk into the engine */}
        {MODE_CARDS.map((card, i) => (
          <FlowLine key={card.mode} id="nsas-flow" d={`M${modeCx(i)},${MODE_Y + MODE_H} L${modeCx(i)},${FAN_IN_Y}`} accent="violet" arrow={false} />
        ))}
        <FlowLine id="nsas-flow" d={`M${modeCx(0)},${FAN_IN_Y} L${modeCx(4)},${FAN_IN_Y}`} accent="violet" arrow={false} />
        <FlowLine id="nsas-flow" d={`M${ENGINE_CX},${FAN_IN_Y} L${ENGINE_CX},370`} accent="violet" />

        <NodePanel x={146} y={372} w={260} h={92} accent="violet" title="Engine" sub={["moves the figure,", "10 steps a second"]} titleSize={19} subSize={13} />
        <FlowLine id="nsas-flow" d="M406,418 L472,418" accent="violet" width={2} />
        <NodePanel x={474} y={372} w={260} h={92} accent="emerald" title="Canvas" sub={["paints only when", "something changed"]} titleSize={19} subSize={13} />

        {MODE_CARDS.map((card, i) => (
          <g key={card.mode}>
            <Pulse x={260} y={118} cls={`nsas-f-a${i}`} accent="cyan" />
            <Pulse x={558} y={118} cls={`nsas-f-b${i}`} accent="cyan" />
            <Pulse x={MODE_OF_CX} y={170} cls={`nsas-f-c${i}`} accent={PULSE_FOR_MODE[i]} />
            <Pulse x={modeCx(i)} y={MODE_Y + MODE_H} cls={`nsas-f-d${i}`} accent={PULSE_FOR_MODE[i]} />
            <Pulse x={406} y={418} cls={`nsas-f-e${i}`} accent="violet" />
          </g>
        ))}
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Four phases                                                      */
/* ------------------------------------------------------------------ */

interface Phase {
  title: string;
  sub: string[];
  position: string;
  accent: DiagramAccent;
  /** Loop percentages during which the travelling dot is in this column. */
  from: number;
  to: number;
}

const PHASES: Phase[] = [
  { title: "Settled", sub: ["does its routine", "until mode changes"], position: "stays put", accent: "cyan", from: 0, to: 23 },
  { title: "Leaving", sub: ["finishes up (2 s", "at most), gets up"], position: "stays put", accent: "cyan", from: 25, to: 49 },
  { title: "Walking", sub: ["crosses the room,", "hurries to work"], position: "CHANGES", accent: "amber", from: 51, to: 75 },
  { title: "Arriving", sub: ["sits down or", "lies down"], position: "stays put", accent: "cyan", from: 77, to: 98 },
];

const PHASE_W = 178;
const PHASE_Y = 96;
const PHASE_H = 100;
const phaseX = (i: number) => 24 + i * 218;

const OLD_Y = 326;
const NEW_Y = 270;
const TRACK_START = 24;
const TRACK_END = 856;
const RAMP_START = phaseX(2);
const RAMP_END = phaseX(2) + PHASE_W;

/** Percent of the loop at which the dot reaches `x`, moving at a steady pace. */
const at = (x: number) => (((x - TRACK_START) / (TRACK_END - TRACK_START)) * 100).toFixed(2);

const DOT_FRAMES = `@keyframes nsas-p-dot { 0% { transform: translate(0px,0px); opacity: 1; } ${at(RAMP_START)}% { transform: translate(${RAMP_START - TRACK_START}px,0px); } ${at(RAMP_END)}% { transform: translate(${RAMP_END - TRACK_START}px,${NEW_Y - OLD_Y}px); } 100% { transform: translate(${TRACK_END - TRACK_START}px,${NEW_Y - OLD_Y}px); opacity: 1; } }`;

const PHASE_CSS = motionCss(12, [
  ...PHASES.map((phase, i) => spotlight(`nsas-p-${i}`, phase.from, phase.to)),
  { name: "nsas-p-dot", frames: DOT_FRAMES, base: "opacity: 0;" },
]);

export function NightShiftFourPhasesDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Every change of mode takes the same four steps, and a figure only changes position while it walks. That one rule is why nobody can jump from the bed to the desk."
      }
    >
      <EditorialFrame
        id="nsas-phase"
        w={880}
        h={426}
        eyebrow="Nobody Teleports"
        chips={[
          { label: "4 phases", accent: "primary" },
          { label: "10 steps a second", accent: "amber" },
        ]}
        footerRight="Only walking moves a figure"
      >
        <MotionStyle css={PHASE_CSS} />

        {/* Return rail: arriving back to settled */}
        <path
          d={`M${phaseX(3) + PHASE_W / 2},${PHASE_Y} L${phaseX(3) + PHASE_W / 2},80 Q${phaseX(3) + PHASE_W / 2},72 ${phaseX(3) + PHASE_W / 2 - 8},72 L${phaseX(0) + PHASE_W / 2 + 8},72 Q${phaseX(0) + PHASE_W / 2},72 ${phaseX(0) + PHASE_W / 2},80 L${phaseX(0) + PHASE_W / 2},${PHASE_Y - 1}`}
          fill="none"
          className={DIAGRAM_ACCENTS.primary.strokeSoft}
          strokeWidth="2"
          markerEnd="url(#nsas-phase-arrow-primary)"
        />
        <rect x={340} y={60} width={200} height={24} rx={6} className="fill-surface-2 stroke-primary/50" strokeWidth="1" />
        <text x={440} y={76.5} textAnchor="middle" className="fill-primary font-mono font-bold" style={{ fontSize: 13 }}>
          and settled again
        </text>

        {PHASES.map((phase, i) => (
          <g key={phase.title} className={`nsas-p-${i}`}>
            <NodePanel
              x={phaseX(i)}
              y={PHASE_Y}
              w={PHASE_W}
              h={PHASE_H}
              accent={phase.accent}
              emphasis={phase.accent === "amber"}
              title={phase.title}
              sub={phase.sub}
              titleSize={19}
              subSize={13}
            />
          </g>
        ))}
        {[0, 1, 2].map((i) => (
          <FlowLine
            key={i}
            id="nsas-phase"
            d={`M${phaseX(i) + PHASE_W},${PHASE_Y + PHASE_H / 2} L${phaseX(i + 1) - 2},${PHASE_Y + PHASE_H / 2}`}
            accent="primary"
            width={2}
          />
        ))}

        {/* Position in the room over time */}
        <SectionLabel x={24} y={224} label="Where the figure is" accent="amber" fontSize={13} />
        {PHASES.map((phase, i) => {
          const a = DIAGRAM_ACCENTS[phase.accent];
          const moving = phase.accent === "amber";
          return (
            <g key={phase.title}>
              <rect
                x={phaseX(i)}
                y={236}
                width={PHASE_W}
                height={138}
                rx={8}
                className={`${a.tintFill} ${moving ? a.strokeSoft : "stroke-foreground/10"}`}
                strokeWidth="1"
              />
              <text
                x={phaseX(i) + PHASE_W / 2}
                y={360}
                textAnchor="middle"
                className={`${moving ? "fill-warning font-bold" : "fill-muted-foreground"} font-mono`}
                style={{ fontSize: 13.5 }}
              >
                {phase.position}
              </text>
            </g>
          );
        })}
        <path
          d={`M${TRACK_START},${OLD_Y} L${RAMP_START},${OLD_Y} L${RAMP_END},${NEW_Y} L${TRACK_END},${NEW_Y}`}
          fill="none"
          className="stroke-amber-500"
          strokeWidth="3.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <text x={phaseX(0) + 14} y={OLD_Y - 14} className="fill-foreground font-heading font-semibold" style={{ fontSize: 16 }}>
          Old spot
        </text>
        <text x={TRACK_END - 14} y={NEW_Y - 14} textAnchor="end" className="fill-foreground font-heading font-semibold" style={{ fontSize: 16 }}>
          New spot
        </text>

        <Pulse x={TRACK_START} y={OLD_Y} cls="nsas-p-dot" accent="amber" r={6} />
      </EditorialFrame>
    </DiagramLightbox>
  );
}
