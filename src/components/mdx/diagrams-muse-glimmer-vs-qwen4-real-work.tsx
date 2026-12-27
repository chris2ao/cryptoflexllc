import { DiagramLightbox } from "./diagram-lightbox";

import { EditorialFrame, NodePanel, FlowLine } from "./diagram-editorial";

import { MotionStyle, motionCss, type Anim } from "./diagram-hermes-deployment-motion";

interface DiagramProps {
  caption?: string;
}

function frames(name: string, stops: [string, string][]): string {
  return `@keyframes ${name} { ${stops.map(([at, css]) => `${at} { ${css} }`).join(" ")} }`;
}

/* ---------- 1. Work per pull request ---------- */

/** Every bar in this diagram grows on one shared clock: 16.5 minutes runs from RACE_START to RACE_END percent. */
const RACE_START = 8;
const RACE_END = 68;
const raceEnd = (minutes: number) => Math.round(RACE_START + ((RACE_END - RACE_START) * minutes) / 16.5);

function raceBar(name: string, end: number, axis: "X" | "Y"): Anim {
  return {
    name,
    frames: frames(name, [
      [`0%,${RACE_START}%`, `transform: scale${axis}(0);`],
      [`${end}%,96%`, `transform: scale${axis}(1);`],
      ["100%", `transform: scale${axis}(0);`],
    ]),
    extra: `transform-box: fill-box; transform-origin: ${axis === "X" ? "left center" : "center bottom"};`,
  };
}

function appear(name: string, at: number): Anim {
  return {
    name,
    frames: frames(name, [
      [`0%,${at - 1}%`, "opacity: 0;"],
      [`${at + 1}%,96%`, "opacity: 1;"],
      ["100%", "opacity: 0;"],
    ]),
  };
}

const WORK_CSS = motionCss(12, [
  // The token piles finish when each model's working time does.
  raceBar("mqw-pm", raceEnd(10.6), "Y"),
  raceBar("mqw-pq", raceEnd(16.5), "Y"),
  raceBar("mqw-wm", raceEnd(10.6), "X"),
  raceBar("mqw-wq", raceEnd(16.5), "X"),
  raceBar("mqw-tm", raceEnd(3.4), "X"),
  raceBar("mqw-tq", raceEnd(5.4), "X"),
  appear("mqw-lm", raceEnd(10.6)),
  appear("mqw-lq", raceEnd(16.5)),
  appear("mqw-sm", raceEnd(3.4)),
  appear("mqw-sq", raceEnd(5.4)),
]);

/** 82,500 tokens is the tall pile; 16,700 is drawn to the same scale. */
const PILE_MAX = 198;
const PILE_MUSE = (PILE_MAX * 16700) / 82500;
const PILE_BASE = 362;

const BAR_X = 424;
const BAR_MAX = 330;
const barWidth = (minutes: number) => (BAR_MAX * minutes) / 16.5;

const TIME_GROUPS = [
  {
    title: "Working time",
    note: "time between requests, gaps capped at 5 min",
    y: 126,
    muse: { min: 10.6, bar: "mqw-wm", label: "mqw-lm" },
    qwen: { min: 16.5, bar: "mqw-wq", label: "mqw-lq" },
  },
  {
    title: "Model time",
    note: "writing plus waiting for the first word",
    y: 266,
    muse: { min: 3.4, bar: "mqw-tm", label: "mqw-sm" },
    qwen: { min: 5.4, bar: "mqw-tq", label: "mqw-sq" },
  },
] as const;

export function MuseQwenWorkPerPullRequestDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "My own measurements, per pull request (a proposed change). Qwen4 writes faster, yet wrote about five times as many tokens, so Muse was done sooner. The two models worked on different cards, so this is not a controlled test."
      }
    >
      <EditorialFrame
        id="mqw-work"
        w={880}
        h={536}
        eyebrow="Per Pull Request"
        chips={[{ label: "My own measurements", accent: "cyan" }]}
        footerRight="The cards were different"
      >
        <MotionStyle css={WORK_CSS} />

        {/* Token piles */}
        <rect x={20} y={62} width={272} height={348} rx={10} className="fill-surface-2/80 stroke-primary/40" strokeWidth="1.5" />
        <text x={156} y={93} textAnchor="middle" className="fill-foreground font-heading font-semibold" style={{ fontSize: 18 }}>
          Tokens written
        </text>
        <text x={156} y={113} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 13 }}>
          (small pieces of text)
        </text>

        <rect x={54} y={PILE_BASE - PILE_MUSE} width={86} height={PILE_MUSE} rx={3} className="mqw-pm fill-emerald-500/80" />
        <rect x={172} y={PILE_BASE - PILE_MAX} width={86} height={PILE_MAX} rx={3} className="mqw-pq fill-violet-500/80" />
        <path d={`M40,${PILE_BASE} L272,${PILE_BASE}`} className="stroke-primary/50" strokeWidth="1.5" />
        <text x={97} y={PILE_BASE - PILE_MUSE - 10} textAnchor="middle" className="mqw-lm fill-success font-mono font-semibold" style={{ fontSize: 18 }}>
          16,700
        </text>
        <text x={215} y={PILE_BASE - PILE_MAX - 10} textAnchor="middle" className="mqw-lq fill-foreground font-mono font-semibold" style={{ fontSize: 18 }}>
          82,500
        </text>
        <text x={97} y={390} textAnchor="middle" className="fill-success font-heading font-semibold" style={{ fontSize: 17 }}>
          Muse
        </text>
        <text x={215} y={390} textAnchor="middle" className="fill-foreground font-heading font-semibold" style={{ fontSize: 17 }}>
          Qwen4
        </text>

        {/* Time race */}
        <rect x={308} y={62} width={552} height={348} rx={10} className="fill-surface-2/80 stroke-primary/40" strokeWidth="1.5" />
        {TIME_GROUPS.map((g) => (
          <g key={g.title}>
            <text x={328} y={g.y - 25} className="fill-foreground font-heading font-semibold" style={{ fontSize: 18 }}>
              {g.title}
            </text>
            <text x={328} y={g.y - 6} className="fill-muted-foreground font-mono" style={{ fontSize: 13 }}>
              {g.note}
            </text>
            <text x={328} y={g.y + 30} className="fill-success font-heading font-semibold" style={{ fontSize: 16 }}>
              Muse
            </text>
            <text x={328} y={g.y + 74} className="fill-foreground font-heading font-semibold" style={{ fontSize: 16 }}>
              Qwen4
            </text>
            <rect x={BAR_X} y={g.y + 8} width={barWidth(g.muse.min)} height={34} rx={3} className={`${g.muse.bar} fill-emerald-500/80`} />
            <rect x={BAR_X} y={g.y + 52} width={barWidth(g.qwen.min)} height={34} rx={3} className={`${g.qwen.bar} fill-violet-500/80`} />
            <text x={BAR_X + barWidth(g.muse.min) + 10} y={g.y + 31} className={`${g.muse.label} fill-success font-mono font-semibold`} style={{ fontSize: 15 }}>
              {`${g.muse.min} min`}
            </text>
            <text x={BAR_X + barWidth(g.qwen.min) + 10} y={g.y + 75} className={`${g.qwen.label} fill-foreground font-mono font-semibold`} style={{ fontSize: 15 }}>
              {`${g.qwen.min} min`}
            </text>
          </g>
        ))}
        <path d="M328,224 L840,224" className="stroke-primary/30" strokeWidth="1" />

        {/* Writing speed */}
        <rect x={20} y={424} width={840} height={58} rx={10} className="fill-surface-1 stroke-amber-500/60" strokeWidth="1.5" />
        <text x={40} y={459} className="fill-foreground font-heading font-semibold" style={{ fontSize: 17 }}>
          Writing speed, middle request
        </text>
        <text x={492} y={459} textAnchor="middle" className="fill-success font-mono font-semibold" style={{ fontSize: 16 }}>
          Muse 189 tok/s
        </text>
        <text x={840} y={459} textAnchor="end" className="fill-foreground font-mono font-semibold" style={{ fontSize: 16 }}>
          Qwen4 320 tok/s (faster)
        </text>
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ---------- 2. The review loop ---------- */

const HOP = 3.5;

type Point = readonly [dx: number, dy: number];

/** A card that follows one connector, corner by corner, each time the loop reaches one of `starts`. */
function hop(name: string, starts: number[], ...path: Point[]): Anim {
  const at = ([dx, dy]: Point) => `transform: translate(${dx}px, ${dy}px);`;
  const home = `opacity: 0; ${at([0, 0])}`;
  const corners: Point[] = [[0, 0], ...path];
  const legs = path.map(([dx, dy], i) => Math.abs(dx - corners[i][0]) + Math.abs(dy - corners[i][1]));
  const length = legs.reduce((sum, leg) => sum + leg, 0);
  const share = (corner: number) => legs.slice(0, corner).reduce((sum, leg) => sum + leg, 0) / length;
  const trips = starts.flatMap((s): [string, string][] => [
    [`${s - 0.2}%`, home],
    ...corners.map((corner, i): [string, string] => [`${(s + HOP * share(i)).toFixed(2)}%`, `opacity: 1; ${at(corner)}`]),
    [`${s + HOP + 0.2}%`, home],
  ]);
  return { name, frames: frames(name, [["0%", home], ...trips, ["100%", home]]), base: "opacity: 0;" };
}

/** A ring around a panel, lit while the card is inside it. */
function ring(name: string, windows: [number, number][]): Anim {
  const lit = windows.flatMap(([from, to]): [string, string][] => [
    [`${from - 0.5}%`, "opacity: 0;"],
    [`${from}%`, "opacity: 1;"],
    [`${to}%`, "opacity: 1;"],
    [`${to + 0.5}%`, "opacity: 0;"],
  ]);
  return { name, frames: frames(name, [["0%", "opacity: 0;"], ...lit, ["100%", "opacity: 0;"]]), base: "opacity: 0;" };
}

/**
 * One trip: my plan goes to Sgt, Sgt assigns it, Dave opens a pull request. The first question is
 * settled by the Colonel and the job goes back to Dave; the second one comes to me before the merge.
 */
const LOOP_CSS = motionCss(32, [
  hop("mqn-plan", [4], [145, 0]),
  hop("mqn-assign", [11], [145, 0]),
  hop("mqn-open", [18, 56], [0, 112]),
  hop("mqn-review", [24.5, 62], [-145, 0]),
  hop("mqn-ask", [31, 68.5], [-145, 0]),
  hop("mqn-answer", [38], [145, 0]),
  hop("mqn-change", [45], [183, 0], [183, -74]),
  hop("mqn-tome", [75], [0, -112]),
  hop("mqn-mine", [81.5], [145, 0]),
  hop("mqn-merge", [87.5], [0, 52]),
  ring("mqn-me", [[1, 4], [78.5, 81.5]]),
  ring("mqn-sgt", [[7.5, 11], [28, 31], [41.5, 45], [65.5, 68.5], [85, 87.5]]),
  ring("mqn-dave", [[14.5, 18], [48.5, 56]]),
  ring("mqn-pr", [[21.5, 24.5], [59.5, 62]]),
  ring("mqn-col", [[34.5, 38], [72, 75]]),
  ring("mqn-merged", [[91, 98]]),
]);

/** Sgt is the tall panel in the middle: every arrow that is not Dave's own work starts or ends with him. */
const NODES = [
  { key: "me", x: 20, y: 62, w: 190, h: 128, accent: "emerald", title: "Me", sub: ["ideas, projects", "and epics"] },
  { key: "col", x: 20, y: 302, w: 190, h: 124, accent: "violet", title: "Col. Smithers", sub: ["the adviser, can", "approve, can't", "change a file"] },
  { key: "sgt", x: 355, y: 62, w: 190, h: 364, accent: "amber", title: "Sgt Johnson", sub: ["plans the job or", "checks my plan,", "assigns it to Dave,", "then reviews the", "code Dave wrote"] },
  { key: "dave", x: 690, y: 62, w: 170, h: 128, accent: "violet", title: "Dave", sub: ["local model,", "codes in a", "sandbox"] },
  { key: "pr", x: 690, y: 302, w: 170, h: 124, accent: "cyan", title: "Pull request", sub: ["a proposed change,", "GitHub's checks", "run on it"] },
  { key: "merged", x: 355, y: 478, w: 190, h: 76, accent: "emerald", title: "Merged", sub: ["through a gate"] },
] as const;

const FLOWS = [
  { d: "M210,104 L355,104", accent: "cyan" },
  { d: "M545,104 L690,104", accent: "cyan" },
  { d: "M810,190 L810,302", accent: "cyan" },
  { d: "M690,390 L545,390", accent: "cyan" },
  { d: "M450,426 L450,478", accent: "emerald" },
  { d: "M545,264 L728,264 L728,190", accent: "amber", dashed: true },
  { d: "M355,334 L210,334", accent: "violet", dashed: true },
  { d: "M210,398 L355,398", accent: "violet", dashed: true },
  { d: "M115,302 L115,190", accent: "violet", dashed: true },
  { d: "M210,168 L355,168", accent: "violet", dashed: true },
] as const;

const HOPS = [
  { cls: "mqn-plan", x: 210, y: 104 },
  { cls: "mqn-assign", x: 545, y: 104 },
  { cls: "mqn-open", x: 810, y: 190 },
  { cls: "mqn-review", x: 690, y: 390 },
  { cls: "mqn-ask", x: 355, y: 334 },
  { cls: "mqn-answer", x: 210, y: 398 },
  { cls: "mqn-change", x: 545, y: 264 },
  { cls: "mqn-tome", x: 115, y: 302 },
  { cls: "mqn-mine", x: 210, y: 168 },
  { cls: "mqn-merge", x: 450, y: 426 },
] as const;

const NOTES = [
  { x: 280, y: 86, anchor: "middle", tone: "fill-foreground", lines: ["a full plan,"] },
  { x: 280, y: 132, anchor: "middle", tone: "fill-foreground", lines: ["or an idea"] },
  { x: 280, y: 196, anchor: "middle", tone: "fill-muted-foreground", lines: ["my answer"] },
  { x: 615, y: 86, anchor: "middle", tone: "fill-foreground", lines: ["assigns the job"] },
  { x: 555, y: 226, anchor: "start", tone: "fill-warning", lines: ["change request:", "a list of changes"] },
  { x: 615, y: 372, anchor: "middle", tone: "fill-foreground", lines: ["for review"] },
  { x: 280, y: 316, anchor: "middle", tone: "fill-muted-foreground", lines: ["asks if stuck"] },
  { x: 280, y: 380, anchor: "middle", tone: "fill-muted-foreground", lines: ["answers or"] },
  { x: 280, y: 426, anchor: "middle", tone: "fill-muted-foreground", lines: ["approves"] },
  { x: 140, y: 242, anchor: "start", tone: "fill-muted-foreground", lines: ["if he can't answer,", "it comes to me"] },
  { x: 20, y: 498, anchor: "start", tone: "fill-muted-foreground", lines: ["Only Dave runs on the", "local model. Sgt and the", "Colonel use cloud models."] },
  { x: 860, y: 498, anchor: "end", tone: "fill-muted-foreground", lines: ["Dashed lines happen", "only when needed."] },
] as const;

export function NightShiftReviewLoopDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "How a job travels. I bring the idea and either plan it myself or hand it to Sgt Johnson to plan. Sgt assigns the job to Dave, who writes the code on the local model and opens a pull request. After GitHub's checks, Sgt merges it through a gate or sends it back with a list of changes. When Sgt is stuck he asks Col. Smithers, who can answer or approve. If the Colonel can't, it comes back to me."
      }
    >
      <EditorialFrame
        id="mqn-loop"
        w={880}
        h={608}
        eyebrow="How A Job Travels"
        chips={[{ label: "Review before merge", accent: "amber" }]}
        footerRight="The Night Shift"
      >
        <MotionStyle css={LOOP_CSS} />

        {NODES.map((n) => (
          <g key={n.key}>
            <NodePanel x={n.x} y={n.y} w={n.w} h={n.h} accent={n.accent} emphasis={n.key === "sgt"} title={n.title} titleSize={18} sub={[...n.sub]} subSize={14} />
            <rect x={n.x - 5} y={n.y - 5} width={n.w + 10} height={n.h + 10} rx={13} fill="none" className={`mqn-${n.key} stroke-primary`} strokeWidth="3" />
          </g>
        ))}

        {FLOWS.map((f) => (
          <FlowLine key={f.d} id="mqn-loop" d={f.d} accent={f.accent} dashed={"dashed" in f} width={2} />
        ))}

        {NOTES.map((note) =>
          note.lines.map((line, i) => (
            <text key={line} x={note.x} y={note.y + i * 20} textAnchor={note.anchor} className={`${note.tone} font-mono`} style={{ fontSize: 14 }}>
              {line}
            </text>
          )),
        )}

        {HOPS.map((h) => (
          <g key={h.cls} className={h.cls}>
            <rect x={h.x - 17} y={h.y - 12} width={34} height={24} rx={4} className="fill-surface-1 stroke-primary" strokeWidth="2.5" />
            <path d={`M${h.x - 10},${h.y - 4} h20 M${h.x - 10},${h.y + 4} h13`} className="stroke-primary" strokeWidth="2" />
          </g>
        ))}
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ---------- 3. Work loops and the request limit ---------- */

const LANES = [
  { key: "m", name: "Muse Glimmer 1.5", hit: 5, total: 28, y: 62 },
  { key: "q", name: "Qwen4 35B", hit: 21, total: 31, y: 184 },
] as const;

const DOT_CSS = motionCss(12, [
  ...Array.from({ length: 31 }, (_, i) => appear(`mql-d${i}`, 5 + i)),
  appear("mql-hit", 50),
  appear("mql-count", 56),
]);

export function MuseQwenRequestLimitDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Hermes stops a work loop that reaches 150 requests to the model, and the job goes on in a later loop. Counting loops with 20 or more requests, Muse hit that limit in 5 of 28 and Qwen4 in 21 of 31. My own measurements, on different cards."
      }
    >
      <EditorialFrame
        id="mql-limit"
        w={880}
        h={400}
        eyebrow="Work Loops That Hit The Limit"
        chips={[{ label: "Limit: 150 requests", accent: "amber" }]}
        footerRight="Loops with 20 or more requests"
      >
        <MotionStyle css={DOT_CSS} />

        {LANES.map((lane) => (
          <g key={lane.key}>
            <rect x={20} y={lane.y} width={840} height={108} rx={10} className="fill-surface-2/80 stroke-primary/40" strokeWidth="1.5" />
            <text x={40} y={lane.y + 38} className="fill-foreground font-heading font-semibold" style={{ fontSize: 19 }}>
              {lane.name}
            </text>
            <text x={840} y={lane.y + 38} textAnchor="end" className="mql-count fill-warning font-mono font-semibold" style={{ fontSize: 18 }}>
              {`${lane.hit} of ${lane.total} hit the limit`}
            </text>
            {Array.from({ length: lane.total }, (_, i) => {
              const cx = 50 + i * 26;
              const cy = lane.y + 74;
              return (
                <g key={i} className={`mql-d${i}`}>
                  <circle cx={cx} cy={cy} r={10} className="fill-surface-1 stroke-primary/60" strokeWidth="2" />
                  {i < lane.hit && <circle cx={cx} cy={cy} r={11} className="mql-hit fill-amber-500" />}
                </g>
              );
            })}
          </g>
        ))}

        <circle cx={50} cy={322} r={10} className="fill-amber-500" />
        <text x={70} y={327} className="fill-foreground font-mono" style={{ fontSize: 14 }}>
          hit 150: stopped, job goes on later
        </text>
        <circle cx={500} cy={322} r={10} className="fill-surface-1 stroke-primary/60" strokeWidth="2" />
        <text x={520} y={327} className="fill-foreground font-mono" style={{ fontSize: 14 }}>
          stayed under the limit
        </text>
      </EditorialFrame>
    </DiagramLightbox>
  );
}
