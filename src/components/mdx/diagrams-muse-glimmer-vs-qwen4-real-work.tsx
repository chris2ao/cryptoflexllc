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

const HOP = 5;

/** A card that crosses one connector each time the loop reaches one of `starts`. */
function hop(name: string, starts: number[], dx: number, dy: number): Anim {
  const stops: [string, string][] = [["0%", "opacity: 0; transform: translate(0px, 0px);"]];
  for (const s of starts) {
    stops.push(
      [`${s - 0.2}%`, "opacity: 0; transform: translate(0px, 0px);"],
      [`${s}%`, "opacity: 1; transform: translate(0px, 0px);"],
      [`${s + HOP}%`, `opacity: 1; transform: translate(${dx}px, ${dy}px);`],
      [`${s + HOP + 0.2}%`, "opacity: 0; transform: translate(0px, 0px);"],
    );
  }
  stops.push(["100%", "opacity: 0; transform: translate(0px, 0px);"]);
  return { name, frames: frames(name, stops), base: "opacity: 0;" };
}

/** A ring around a panel, lit while the card is inside it. */
function ring(name: string, windows: [number, number][]): Anim {
  const stops: [string, string][] = [["0%", "opacity: 0;"]];
  for (const [from, to] of windows) {
    stops.push([`${from - 0.5}%`, "opacity: 0;"], [`${from}%`, "opacity: 1;"], [`${to}%`, "opacity: 1;"], [`${to + 0.5}%`, "opacity: 0;"]);
  }
  stops.push(["100%", "opacity: 0;"]);
  return { name, frames: frames(name, stops), base: "opacity: 0;" };
}

const LOOP_CSS = motionCss(18, [
  hop("mqn-h1", [7], 69, 0),
  hop("mqn-h2", [17, 55], 69, 0),
  hop("mqn-h3", [27, 65], 0, 108),
  hop("mqn-h4", [37, 75], -69, 0),
  hop("mqn-h5", [46], 0, -108),
  hop("mqn-h6", [85], -69, 0),
  ring("mqn-jira", [[1, 7]]),
  ring("mqn-dave", [[12, 17], [51, 55]]),
  ring("mqn-pr", [[22, 27], [60, 65]]),
  ring("mqn-checks", [[32, 37], [70, 75]]),
  ring("mqn-sgt", [[42, 46], [80, 85]]),
  ring("mqn-merged", [[90, 98]]),
]);

const NODES = [
  { key: "jira", x: 20, y: 66, accent: "muted", title: "Jira card", sub: ["made ready"] },
  { key: "dave", x: 323, y: 66, accent: "violet", title: "Dave, developer", sub: ["local model,", "codes in a sandbox"] },
  { key: "pr", x: 626, y: 66, accent: "cyan", title: "Pull request", sub: ["a proposed change"] },
  { key: "checks", x: 626, y: 270, accent: "cyan", title: "GitHub checks", sub: ["they run on it"] },
  { key: "sgt", x: 323, y: 270, accent: "amber", title: "Sgt Johnson reviews", sub: ["reads the diff", "against the card"] },
  { key: "merged", x: 20, y: 270, accent: "emerald", title: "Merged", sub: ["through a gate"] },
] as const;

const HOPS = [
  { cls: "mqn-h1", x: 254, y: 114 },
  { cls: "mqn-h2", x: 557, y: 114 },
  { cls: "mqn-h3", x: 743, y: 162 },
  { cls: "mqn-h4", x: 626, y: 318 },
  { cls: "mqn-h5", x: 440, y: 270 },
  { cls: "mqn-h6", x: 323, y: 318 },
] as const;

export function NightShiftReviewLoopDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "How a job travels. Dave writes the code on the local model and opens a pull request. After GitHub's checks, Sgt Johnson either merges it through a gate or sends it back with a list of changes, and it goes round again."
      }
    >
      <EditorialFrame
        id="mqn-loop"
        w={880}
        h={456}
        eyebrow="How A Job Travels"
        chips={[{ label: "Review before merge", accent: "amber" }]}
        footerRight="The Night Shift"
      >
        <MotionStyle css={LOOP_CSS} />

        {NODES.map((n) => (
          <g key={n.key}>
            <NodePanel x={n.x} y={n.y} w={234} h={96} accent={n.accent} emphasis={n.key === "sgt"} title={n.title} titleSize={18} sub={[...n.sub]} subSize={14} />
            <rect x={n.x - 5} y={n.y - 5} width={244} height={106} rx={13} fill="none" className={`mqn-${n.key} stroke-primary`} strokeWidth="3" />
          </g>
        ))}

        <FlowLine id="mqn-loop" d="M254,114 L323,114" accent="cyan" width={2} />
        <FlowLine id="mqn-loop" d="M557,114 L626,114" accent="cyan" width={2} />
        <FlowLine id="mqn-loop" d="M743,162 L743,270" accent="cyan" width={2} />
        <FlowLine id="mqn-loop" d="M626,318 L557,318" accent="cyan" width={2} />
        <FlowLine id="mqn-loop" d="M440,270 L440,162" accent="amber" dashed width={2.5} />
        <FlowLine id="mqn-loop" d="M323,318 L254,318" accent="emerald" width={2} />

        <text x={458} y={210} className="fill-warning font-mono font-semibold" style={{ fontSize: 14 }}>
          change request:
        </text>
        <text x={458} y={230} className="fill-warning font-mono" style={{ fontSize: 14 }}>
          a list of changes
        </text>
        <text x={422} y={220} textAnchor="end" className="fill-muted-foreground font-mono" style={{ fontSize: 14 }}>
          Dave fixes it
        </text>

        <text x={440} y={398} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 14 }}>
          Only Dave runs on the local model. The reviewer uses a cloud model.
        </text>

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
