import { DiagramLightbox } from "./diagram-lightbox";

import { EditorialFrame, FlowLine, SectionLabel } from "./diagram-editorial";

import { MotionStyle, motionCss, type Anim } from "./diagram-hermes-deployment-motion";

interface DiagramProps {
  caption?: string;
}

function frames(name: string, stops: [string, string][]): string {
  return `@keyframes ${name} { ${stops.map(([at, css]) => `${at} { ${css} }`).join(" ")} }`;
}

/* ---------- How the ranking misled ---------- */

const BAR_X = 40;
const BAR_W = 800;
const GAP = 8;

const SPLIT_ROWS = [
  { name: "writing-plans", own: 58.3, all: 216.86, ownLabel: "$58", allLabel: "$217", y: 250 },
  { name: "ticket-filing skill", own: 15, all: 141, ownLabel: "$15", allLabel: "$141", y: 364 },
] as const;

/* Both rows share one dollar scale. */
const dollars = (v: number) => (v / 216.86) * (BAR_W - GAP);

const SPLIT_CSS = motionCss(10, [
  {
    name: "isl-cut",
    frames: frames("isl-cut", [
      ["0%,14%", "transform: scaleY(0);"],
      ["24%,94%", "transform: scaleY(1);"],
      ["100%", "transform: scaleY(0);"],
    ]),
    extra: "transform-box: fill-box; transform-origin: center top;",
  },
  {
    name: "isl-rest",
    frames: frames("isl-rest", [
      ["0%,26%", `transform: translateX(-${GAP}px);`],
      ["38%,94%", "transform: translateX(0);"],
      ["100%", `transform: translateX(-${GAP}px);`],
    ]),
  },
  {
    name: "isl-own",
    frames: frames("isl-own", [
      ["0%,30%", "opacity: 0;"],
      ["42%,94%", "opacity: 1;"],
      ["100%", "opacity: 0;"],
    ]),
  },
]);

export function SkillOwnCostSplitDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "A use was counted until my next message, so work done after the skill was billed to it. Splitting each use at the first change to a work file gives the own part. For a skill whose job is to change files, the truth lies between the two numbers. Costs are per month, at API prices."
      }
    >
      <EditorialFrame
        id="isl-own-split"
        w={880}
        h={494}
        eyebrow="How the Ranking Misled"
        chips={[{ label: "API prices", accent: "muted" }]}
        footerRight="Split at the first file change"
      >
        <MotionStyle css={SPLIT_CSS} />

        <SectionLabel x={40} y={76} label="One use of a skill, as first counted" accent="muted" fontSize={13} />
        <FlowLine id="isl-own-split" d="M40,128 L840,128" accent="muted" width={2} arrow={false} />
        {[40, 362, 840].map((x) => (
          <rect key={x} x={x - 5} y={123} width={10} height={10} className={x === 362 ? "fill-amber-500" : "fill-muted-foreground"} />
        ))}
        <text x={40} y={110} className="fill-foreground font-mono" style={{ fontSize: 14 }}>
          skill starts
        </text>
        <text x={362} y={110} textAnchor="middle" className="fill-warning font-mono font-semibold" style={{ fontSize: 14 }}>
          first change to a work file
        </text>
        <text x={840} y={110} textAnchor="end" className="fill-foreground font-mono" style={{ fontSize: 14 }}>
          my next message
        </text>
        <text x={201} y={156} textAnchor="middle" className="fill-primary font-mono font-semibold" style={{ fontSize: 14 }}>
          the skill&apos;s own part
        </text>
        <text x={601} y={156} textAnchor="middle" className="fill-warning font-mono font-semibold" style={{ fontSize: 14 }}>
          work after it (often the build)
        </text>

        <path d="M40,184 L840,184" className="stroke-primary/25" strokeWidth="1" />
        <SectionLabel x={40} y={214} label="Cost a month, last 30 days, one scale" accent="primary" fontSize={13} />

        {SPLIT_ROWS.map((r) => {
          const own = dollars(r.own);
          const restX = BAR_X + own + GAP;
          const rest = dollars(r.all) - own;
          const end = restX + rest;
          return (
            <g key={r.name}>
              <text x={BAR_X} y={r.y} className="fill-foreground font-heading font-semibold" style={{ fontSize: 17 }}>
                {r.name}
              </text>
              <text x={end} y={r.y} textAnchor="end" className="fill-muted-foreground font-mono" style={{ fontSize: 14 }}>
                everything counted: {r.allLabel}
              </text>
              <rect x={BAR_X} y={r.y + 12} width={own} height={44} rx={5} className="fill-primary/25 stroke-primary" strokeWidth="2" />
              <g className="isl-rest">
                <rect x={restX} y={r.y + 12} width={rest} height={44} rx={5} className="fill-amber-500/[0.12] stroke-amber-500/70" strokeWidth="1.5" />
                <text x={restX + rest / 2} y={r.y + 39} textAnchor="middle" className="fill-warning font-mono" style={{ fontSize: 14 }}>
                  work after it
                </text>
              </g>
              <path d={`M${BAR_X + own + GAP / 2},${r.y + 6} L${BAR_X + own + GAP / 2},${r.y + 64}`} className="isl-cut stroke-foreground" strokeWidth="2" strokeDasharray="5 3" />
              <text x={BAR_X} y={r.y + 78} className="isl-own fill-primary font-mono font-semibold" style={{ fontSize: 15 }}>
                own part: {r.ownLabel}
              </text>
            </g>
          );
        })}
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ---------- Four loops scoreboard ---------- */

const X0 = 300;
const MAX = 250;

type Tone = "emerald" | "violet";

interface Pair {
  tag: string;
  before: number;
  after: number;
  /** Full-track value for this pair; each pair has its own scale. */
  full: number;
  b: string;
  a: string;
}

interface Loop {
  name: string;
  unit: string;
  how: string;
  y: number;
  h: number;
  tone: Tone;
  pairs: Pair[];
  notes: string[];
}

const LOOPS: Loop[] = [
  {
    name: "wrap-up",
    unit: "calls per use",
    how: "measured, 8 real uses",
    y: 96,
    h: 90,
    tone: "emerald",
    pairs: [{ tag: "", before: 7.5, after: 4, full: 7.5, b: "7.5", a: "4" }],
    notes: ["the promise was", "2 calls"],
  },
  {
    name: "blog-post",
    unit: "minutes per post",
    how: "measured, 2 old posts",
    y: 196,
    h: 130,
    tone: "emerald",
    pairs: [
      { tag: "post A", before: 14.5, after: 6.7, full: 14.5, b: "14.5 min", a: "6.7 min" },
      { tag: "post B", before: 21.2, after: 9.2, full: 21.2, b: "21.2 min", a: "9.2 min" },
    ],
    notes: ["both posts made", "again from their", "original notes"],
  },
  {
    name: "deep-research",
    unit: "agent cost, run time",
    how: "measured, 2 runs joined",
    y: 336,
    h: 130,
    tone: "emerald",
    pairs: [
      { tag: "agents", before: 12.27, after: 6.2, full: 12.27, b: "$12.27", a: "about $6.20" },
      { tag: "time", before: 23, after: 10, full: 23, b: "23 min", a: "about 10 min" },
    ],
    notes: ["same research", "question, run", "again"],
  },
  {
    name: "brainstorming",
    unit: "my later idea already",
    how: "in reply one, blind test",
    y: 476,
    h: 90,
    tone: "violet",
    pairs: [{ tag: "", before: 3, after: 8, full: 18, b: "3 of 18", a: "8 of 18" }],
    notes: ["version 4; final", "layout, one run:", "3 of 9"],
  },
];

const TONE_BAR: Record<Tone, string> = { emerald: "fill-emerald-500", violet: "fill-violet-500" };
const TONE_TEXT: Record<Tone, string> = { emerald: "fill-success", violet: "fill-foreground" };
const TONE_EDGE: Record<Tone, string> = { emerald: "stroke-emerald-500/50", violet: "stroke-violet-500/70" };

function morph(name: string, from: number, at: number): Anim {
  return {
    name,
    frames: frames(name, [
      [`0%,${at}%`, `transform: scaleX(${from.toFixed(3)});`],
      [`${at + 14}%,94%`, "transform: scaleX(1);"],
      ["100%", `transform: scaleX(${from.toFixed(3)});`],
    ]),
    extra: "transform-box: fill-box; transform-origin: left center;",
  };
}

const SCORE_CSS = motionCss(
  11,
  LOOPS.flatMap((l, i) => l.pairs.map((p, j) => morph(`isl-m${i}${j}`, p.before / p.after, 10 + i * 9))),
);

export function FourLoopsScoreboardDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Four skills, four different measurements, each on its own scale. Three got cheaper or faster. Brainstorming got better at bringing ideas, and its first reply costs more. 5x was the first target. Nothing measured reached it."
      }
    >
      <EditorialFrame
        id="isl-scoreboard"
        w={880}
        h={668}
        eyebrow="Four Loops, Before and After"
        chips={[{ label: "Own scales", accent: "amber" }]}
        footerRight="Better, but not 5x"
      >
        <MotionStyle css={SCORE_CSS} />

        <rect x={X0} y={68} width={14} height={14} rx={2} className="fill-muted-foreground/45" />
        <text x={X0 + 22} y={80} className="fill-muted-foreground font-mono" style={{ fontSize: 13 }}>
          before
        </text>
        <rect x={X0 + 90} y={68} width={14} height={14} rx={2} className="fill-emerald-500" />
        <rect x={X0 + 108} y={68} width={14} height={14} rx={2} className="fill-violet-500" />
        <text x={X0 + 130} y={80} className="fill-muted-foreground font-mono" style={{ fontSize: 13 }}>
          after
        </text>

        {LOOPS.map((l, i) => {
          const mid = l.y + l.h / 2;
          const block = l.pairs.length * 44 + (l.pairs.length - 1) * 12;
          return (
            <g key={l.name}>
              <rect x={20} y={l.y} width={840} height={l.h} rx={10} className={`fill-surface-2/80 ${TONE_EDGE[l.tone]}`} strokeWidth="1.5" />
              <text x={38} y={mid - 14} className="fill-foreground font-heading font-semibold" style={{ fontSize: 18 }}>
                {l.name}
              </text>
              <text x={38} y={mid + 8} className="fill-foreground font-mono" style={{ fontSize: 13 }}>
                {l.unit}
              </text>
              <text x={38} y={mid + 27} className="fill-muted-foreground font-mono" style={{ fontSize: 12.5 }}>
                {l.how}
              </text>
              {l.pairs.map((p, j) => {
                const y = mid - block / 2 + j * 56;
                const wb = (p.before / p.full) * MAX;
                const wa = (p.after / p.full) * MAX;
                return (
                  <g key={p.b}>
                    {p.tag ? (
                      <text x={X0 - 10} y={y + 27} textAnchor="end" className="fill-muted-foreground font-mono" style={{ fontSize: 12.5 }}>
                        {p.tag}
                      </text>
                    ) : null}
                    <rect x={X0} y={y + 1} width={wb} height={18} rx={3} className="fill-muted-foreground/45" />
                    <text x={X0 + MAX + 12} y={y + 15} className="fill-muted-foreground font-mono" style={{ fontSize: 14 }}>
                      {p.b}
                    </text>
                    <rect x={X0} y={y + 25} width={wa} height={18} rx={3} className={`isl-m${i}${j} ${TONE_BAR[l.tone]}`} />
                    <text x={X0 + MAX + 12} y={y + 39} className={`font-mono font-semibold ${TONE_TEXT[l.tone]}`} style={{ fontSize: 15 }}>
                      {p.a}
                    </text>
                  </g>
                );
              })}
              {l.notes.map((n, k) => (
                <text key={n} x={696} y={mid + 5 + (k - (l.notes.length - 1) / 2) * 19} className="fill-muted-foreground font-mono" style={{ fontSize: 13 }}>
                  {n}
                </text>
              ))}
              <path d={`M682,${l.y + 14} L682,${l.y + l.h - 14}`} className="stroke-muted-foreground/30" strokeWidth="1" />
            </g>
          );
        })}

        <text x={440} y={598} textAnchor="middle" className="fill-warning font-heading font-semibold" style={{ fontSize: 17 }}>
          5x was the first target. Nothing measured reached it.
        </text>
        <text x={440} y={618} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 13 }}>
          the four loops cost about $96 at API prices
        </text>
      </EditorialFrame>
    </DiagramLightbox>
  );
}
