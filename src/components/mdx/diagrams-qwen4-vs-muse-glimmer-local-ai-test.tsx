/**
 * "Qwen4 35B vs Muse Glimmer 1.5" blog post diagrams: editorial SVG,
 * themed to site colors. Qwen4 is always cyan and Muse is always violet.
 * Base styles are the finished diagram; CSS motion only runs when the
 * reader allows it (see diagram-hermes-deployment-motion.tsx).
 */

import { DiagramLightbox } from "./diagram-lightbox";
import {
  EditorialFrame,
  NodePanel,
  FlowLine,
  SectionLabel,
  StepBadge,
} from "./diagram-editorial";
import {
  MotionStyle,
  Pulse,
  lit,
  travel,
  motionCss,
  type Anim,
} from "./diagram-hermes-deployment-motion";

interface DiagramProps {
  caption?: string;
}

/** Keyframes from a list of [percent selector, declarations] pairs. */
function frames(name: string, stops: [string, string][]): string {
  return `@keyframes ${name} { ${stops.map(([at, css]) => `${at} { ${css} }`).join(" ")} }`;
}

/** A bar that grows from its left edge between `from` and `to` percent. */
function fillBar(name: string, stops: [string, number][]): Anim {
  return {
    name,
    frames: frames(
      name,
      stops.map(([at, s]) => [at, `transform: scaleX(${s});`])
    ),
    extra: "transform-box: fill-box; transform-origin: 0% 50%;",
  };
}

/* ------------------------------------------------------------------ */
/* 1. Mixture of experts vs dense                                      */
/* ------------------------------------------------------------------ */

const WORDS = [0, 1, 2, 3] as const;

/** Which 3 of the 35 cells fire for each of the four example words. */
const EXPERT_PICKS: readonly (readonly number[])[] = [
  [1, 17, 31],
  [5, 9, 27],
  [12, 22, 33],
  [3, 14, 29],
];

/** Visible during one quarter of the loop only. */
function wordSlot(name: string, i: number): Anim {
  const from = i * 25;
  const on = "opacity: 1;";
  const off = "opacity: 0;";
  const stops: [string, string][] =
    i === 0
      ? [["0%,23%", on], ["25%,98%", off], ["100%", on]]
      : [[`0%,${from - 2}%`, off], [`${from}%,${from + 23}%`, on], [`${from + 25 > 98 ? 100 : from + 25}%,100%`, off]];
  return { name, frames: frames(name, stops), base: i === 0 ? undefined : "opacity: 0;" };
}

const EVERY_WORD: Anim = {
  name: "qmv-all",
  frames: frames("qmv-all", [
    ["0%,22%", "opacity: 1;"],
    ["25%", "opacity: 0.15;"],
    ["28%,47%", "opacity: 1;"],
    ["50%", "opacity: 0.15;"],
    ["53%,72%", "opacity: 1;"],
    ["75%", "opacity: 0.15;"],
    ["78%,97%", "opacity: 1;"],
    ["100%", "opacity: 0.15;"],
  ]),
};

const MOE_CSS = motionCss(8, [
  ...WORDS.map((i) => wordSlot(`qmv-w${i}`, i)),
  EVERY_WORD,
]);

const qwenCell = (n: number) => ({ x: 49 + (n % 7) * 52, y: 178 + Math.floor(n / 7) * 38 });
const museCell = (n: number) => ({ x: 477 + (n % 6) * 60, y: 178 + Math.floor(n / 6) * 38 });

function SidePanel({
  x,
  title,
  sub,
  titleFill,
  stroke,
  tint,
  lines,
}: {
  x: number;
  title: string;
  sub: string;
  titleFill: string;
  stroke: string;
  tint: string;
  lines: readonly [string, string, string];
}) {
  return (
    <g>
      <rect x={x} y={106} width={414} height={360} rx={12} className={`fill-surface-2/80 ${stroke}`} strokeWidth="1.5" />
      <rect x={x} y={106} width={414} height={360} rx={12} className={tint} />
      <text x={x + 207} y={138} textAnchor="middle" className={`${titleFill} font-heading font-semibold`} style={{ fontSize: 20 }}>
        {title}
      </text>
      <text x={x + 207} y={160} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 14 }}>
        {sub}
      </text>
      <text x={x + 207} y={396} textAnchor="middle" className="fill-foreground font-heading font-semibold" style={{ fontSize: 17 }}>
        {lines[0]}
      </text>
      <text x={x + 207} y={422} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 14 }}>
        {lines[1]}
      </text>
      <text x={x + 207} y={444} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 14 }}>
        {lines[2]}
      </text>
    </g>
  );
}

export function QwenMuseMoeVsDenseDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "A simplified picture. Qwen4 is a mixture of experts, so only about 3 billion of its 35 billion numbers work on each word, and a different few each time. Muse is dense, so all of its roughly 29.6 billion work on every word."
      }
    >
      <EditorialFrame
        id="qmv-moe"
        w={880}
        h={528}
        eyebrow="Who Works on Each Word"
        chips={[{ label: "Simplified picture", accent: "muted" }]}
        footerRight="Cells are a picture, not a parts list"
      >
        <MotionStyle css={MOE_CSS} />

        <text x={296} y={82} textAnchor="end" className="fill-muted-foreground font-mono" style={{ fontSize: 14 }}>
          one word at a time
        </text>
        {WORDS.map((i) => (
          <g key={i}>
            <rect x={310 + i * 102} y={62} width={92} height={30} rx={6} className="fill-surface-2/80 stroke-foreground/25" />
            <rect
              x={310 + i * 102}
              y={62}
              width={92}
              height={30}
              rx={6}
              className={`qmv-w${i} fill-primary/25 stroke-primary`}
              strokeWidth="2"
              opacity={i === 0 ? 1 : 0}
            />
            <text x={356 + i * 102} y={82} textAnchor="middle" className="fill-foreground font-mono" style={{ fontSize: 14 }}>
              word {i + 1}
            </text>
          </g>
        ))}

        <SidePanel
          x={20}
          title="Qwen4 35B"
          sub="mixture of experts: a few take turns"
          titleFill="fill-cyan-600"
          stroke="stroke-cyan-500/60"
          tint="fill-cyan-500/[0.06]"
          lines={["3 of 35 cells light per word", "a small part picks which ones fit", "about 3B of 35B numbers used"]}
        />
        <SidePanel
          x={446}
          title="Muse Glimmer 1.5"
          sub="dense: everybody, every time"
          titleFill="fill-violet-500"
          stroke="stroke-violet-500/60"
          tint="fill-violet-500/[0.06]"
          lines={["all 30 cells light every word", "nobody sits out", "about 29.6B of 29.6B numbers used"]}
        />

        {Array.from({ length: 35 }, (_, n) => (
          <rect key={n} {...qwenCell(n)} width={44} height={30} rx={6} className="fill-surface-1 stroke-cyan-500/40" />
        ))}
        {EXPERT_PICKS.map((cells, i) => (
          <g key={i} className={`qmv-w${i}`} opacity={i === 0 ? 1 : 0}>
            {cells.map((n) => (
              <rect key={n} {...qwenCell(n)} width={44} height={30} rx={6} className="fill-cyan-500 stroke-cyan-500" strokeWidth="2" />
            ))}
          </g>
        ))}

        {Array.from({ length: 30 }, (_, n) => (
          <rect key={n} {...museCell(n)} width={52} height={30} rx={6} className="fill-surface-1 stroke-violet-500/40" />
        ))}
        <g className="qmv-all">
          {Array.from({ length: 30 }, (_, n) => (
            <rect key={n} {...museCell(n)} width={52} height={30} rx={6} className="fill-violet-500 stroke-violet-500" />
          ))}
        </g>
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 2. The race over the 18 harder runs                                 */
/* ------------------------------------------------------------------ */

const RACE_BAR_W = 612;
const MUSE_BAR_W = Math.round((RACE_BAR_W * 0.62) / 2.36);
const MUSE_FINISH_X = Math.round(40 + (800 * 2.06) / 2.75);

const RACE_CSS = motionCss(11, [
  fillBar("qmr-q", [["0%", 0.001], ["80%,96%", 1], ["100%", 0.001]]),
  fillBar("qmr-m", [["0%", 0.001], ["59.9%,96%", 1], ["100%", 0.001]]),
  {
    name: "qmr-head",
    frames: frames("qmr-head", [
      ["0%", "transform: translateX(0px); opacity: 1;"],
      ["80%", "transform: translateX(800px); opacity: 1;"],
      ["82%,100%", "transform: translateX(800px); opacity: 0;"],
    ]),
    base: "opacity: 0;",
  },
  lit("qmr-mdone", 60, 0.2),
  lit("qmr-qdone", 80, 0.2),
]);

function Lane({
  y,
  name,
  speed,
  amount,
  barW,
  barCls,
  textFill,
  stroke,
  tint,
  barFill,
}: {
  y: number;
  name: string;
  speed: string;
  amount: string;
  barW: number;
  barCls: string;
  textFill: string;
  stroke: string;
  tint: string;
  barFill: string;
}) {
  return (
    <g>
      <rect x={20} y={y} width={840} height={106} rx={10} className={`fill-surface-2/80 ${stroke}`} strokeWidth="1.5" />
      <rect x={20} y={y} width={840} height={106} rx={10} className={tint} />
      <text x={40} y={y + 34} className={`${textFill} font-heading font-semibold`} style={{ fontSize: 20 }}>
        {name}
      </text>
      <text x={228} y={y + 33} className="fill-muted-foreground font-mono" style={{ fontSize: 14 }}>
        {speed}
      </text>
      <rect x={40} y={y + 52} width={RACE_BAR_W} height={34} rx={6} className="fill-foreground/5" />
      <rect x={40} y={y + 52} width={barW} height={34} rx={6} className={`${barCls} ${barFill}`} />
      <text x={844} y={y + 68} textAnchor="end" className="fill-foreground font-heading font-bold" style={{ fontSize: 21 }}>
        {amount}
      </text>
      <text x={844} y={y + 88} textAnchor="end" className="fill-muted-foreground font-mono" style={{ fontSize: 14 }}>
        tokens written
      </text>
    </g>
  );
}

export function QwenMuseRaceDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Local measurements from test two, 18 runs each. Qwen4 wrote much faster but wrote 2.36 million tokens and needed 2.75 hours of working time. Muse wrote slower, needed only 0.62 million tokens and finished in 2.06 hours."
      }
    >
      <EditorialFrame
        id="qmv-race"
        w={880}
        h={506}
        eyebrow="The Slower Writer Finished First"
        chips={[{ label: "Local measurements", accent: "primary" }]}
        footerRight="Test two · 18 runs each · one Mac"
      >
        <MotionStyle css={RACE_CSS} />
        <Lane
          y={60}
          name="Qwen4 35B"
          speed="writes fast: 312.8 tok/s (both tests)"
          amount="2.36 M"
          barW={RACE_BAR_W}
          barCls="qmr-q"
          textFill="fill-cyan-600"
          stroke="stroke-cyan-500/60"
          tint="fill-cyan-500/[0.05]"
          barFill="fill-cyan-500"
        />
        <Lane
          y={178}
          name="Muse Glimmer 1.5"
          speed="writes slower: 123.2 tok/s (both tests)"
          amount="0.62 M"
          barW={MUSE_BAR_W}
          barCls="qmr-m"
          textFill="fill-violet-500"
          stroke="stroke-violet-500/60"
          tint="fill-violet-500/[0.05]"
          barFill="fill-violet-500"
        />

        <SectionLabel x={20} y={318} label="Working time for the 18 runs" />
        <rect x={40} y={385} width={800} height={6} rx={3} className="fill-foreground/15" />
        {[0, 0.5, 1, 1.5, 2, 2.5].map((h) => (
          <g key={h}>
            <line x1={40 + (800 * h) / 2.75} y1={391} x2={40 + (800 * h) / 2.75} y2={399} className="stroke-foreground/40" />
            <text x={40 + (800 * h) / 2.75} y={418} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 13.5 }}>
              {h} h
            </text>
          </g>
        ))}
        <g className="qmr-mdone">
          <rect x={MUSE_FINISH_X - 2} y={362} width={4} height={38} className="fill-violet-500" />
          <text x={MUSE_FINISH_X} y={352} textAnchor="middle" className="fill-violet-500 font-heading font-bold" style={{ fontSize: 17 }}>
            Muse done: 2.06 h
          </text>
        </g>
        <g className="qmr-qdone">
          <rect x={836} y={362} width={4} height={38} className="fill-cyan-500" />
          <text x={844} y={320} textAnchor="end" className="fill-cyan-600 font-heading font-bold" style={{ fontSize: 17 }}>
            Qwen4 done: 2.75 h
          </text>
          <line x1={838} y1={328} x2={838} y2={362} className="stroke-cyan-500/50" strokeDasharray="3 3" />
        </g>
        <g transform="translate(40 388)">
          <g className="qmr-head" style={{ opacity: 0 }}>
            <circle r={11} className="fill-primary/25" />
            <circle r={6} className="fill-primary" />
          </g>
        </g>

        <text x={440} y={450} textAnchor="middle" className="fill-foreground font-mono" style={{ fontSize: 14 }}>
          About a quarter of the tokens, a quarter less time
        </text>
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 3. The 90 percent line                                              */
/* ------------------------------------------------------------------ */

/** x position of a percentage on the full 0 to 100 bar. */
const fullX = (p: number) => 40 + p * 8;
/** x position of a percentage on the 85 to 95 close-up bar. */
const zoomX = (p: number) => Math.round(40 + (p - 85) * 80);

const LINE_CSS = motionCss(11, [
  fillBar("qml-full", [["0%,4%", 0.001], ["36%,95%", 1], ["100%", 0.001]]),
  fillBar("qml-zoom", [["0%,36%", 0.001], ["46%", 0.72], ["53%", 0.91], ["62%,95%", 1], ["100%", 0.001]]),
  lit("qml-gap", 62, 0),
  lit("qml-verdict", 68, 0.15),
]);

export function QwenMuseNinetyLineDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Muse was ahead in 89.3% of 10,000 redraws of test two. The rule locked before the runs asked for 90%, so the result is no clear difference. With six other random seeds it was 88.2% to 89.3%."
      }
    >
      <EditorialFrame
        id="qmv-line"
        w={880}
        h={490}
        eyebrow="The 90 Percent Line"
        chips={[{ label: "10,000 redraws", accent: "primary" }]}
        footerRight="Test two · rule locked before the runs"
      >
        <MotionStyle css={LINE_CSS} />

        <text x={40} y={90} className="fill-foreground font-heading font-semibold" style={{ fontSize: 17 }}>
          Redraws with Muse ahead
        </text>
        <text x={840} y={94} textAnchor="end" className="fill-violet-500 font-heading font-bold" style={{ fontSize: 34 }}>
          89.3%
        </text>

        {/* Full scale */}
        <rect x={40} y={124} width={800} height={36} rx={6} className="fill-foreground/10" />
        <rect x={40} y={124} width={fullX(89.3) - 40} height={36} rx={6} className="qml-full fill-violet-500" />
        <line x1={fullX(90)} y1={110} x2={fullX(90)} y2={168} className="stroke-amber-500" strokeWidth="3" />
        <rect x={fullX(85)} y={118} width={80} height={48} rx={4} className="stroke-foreground/50" strokeWidth="1.5" strokeDasharray="4 3" />
        {[0, 50].map((p) => (
          <text key={p} x={fullX(p)} y={182} textAnchor={p === 0 ? "start" : "middle"} className="fill-muted-foreground font-mono" style={{ fontSize: 13.5 }}>
            {p}%
          </text>
        ))}
        <FlowLine id="qmv-line" d={`M${fullX(90)},168 L${fullX(90)},204 L300,204`} accent="muted" dashed />

        {/* Close-up */}
        <SectionLabel x={40} y={209} label="Close-up: 85% to 95%" />
        <rect x={40} y={252} width={800} height={46} rx={6} className="fill-foreground/10" />
        <rect x={40} y={252} width={zoomX(89.3) - 40} height={46} rx={6} className="qml-zoom fill-violet-500" />
        <line x1={zoomX(90)} y1={242} x2={zoomX(90)} y2={308} className="stroke-amber-500" strokeWidth="3" />
        <text x={zoomX(90)} y={234} textAnchor="middle" className="fill-warning font-heading font-bold" style={{ fontSize: 16 }}>
          90% needed
        </text>
        <g className="qml-gap">
          <text x={zoomX(90) + 14} y={281} className="fill-warning font-heading font-bold" style={{ fontSize: 17 }}>
            stops 0.7 of a point short
          </text>
        </g>
        <text x={40} y={320} className="fill-muted-foreground font-mono" style={{ fontSize: 13.5 }}>
          85%
        </text>
        <text x={840} y={320} textAnchor="end" className="fill-muted-foreground font-mono" style={{ fontSize: 13.5 }}>
          95%
        </text>
        <path
          d={`M${zoomX(88.2)},306 L${zoomX(88.2)},314 L${zoomX(89.3)},314 L${zoomX(89.3)},306`}
          className="stroke-violet-500"
          strokeWidth="1.5"
          fill="none"
        />
        <text x={zoomX(88.2)} y={336} className="fill-muted-foreground font-mono" style={{ fontSize: 14 }}>
          six other random seeds: 88.2% to 89.3%
        </text>

        <g className="qml-verdict">
          <NodePanel
            x={200}
            y={358}
            w={480}
            h={82}
            accent="amber"
            emphasis
            title="No clear difference"
            titleSize={21}
            sub={["5-point lead: yes. 90% of redraws: no."]}
            subSize={14}
          />
        </g>
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 4. The switch sequence                                              */
/* ------------------------------------------------------------------ */

const CHECKS = [
  "Asks for its key",
  "Right context size",
  "Answers with a tool call",
  "Memory check",
  "Two test photos",
  "It is the right model",
] as const;

/** Full strength between `from` and `to` percent, dim otherwise. */
function inWindow(name: string, from: number, to: number): Anim {
  return {
    name,
    frames: frames(name, [
      [`0%,${from - 1}%`, "opacity: 0.3;"],
      [`${from + 1}%,${to}%`, "opacity: 1;"],
      [`${to + 2}%,100%`, "opacity: 0.3;"],
    ]),
  };
}

/** The old model is in memory at the start, and again after a failed check. */
const OLD_MODEL_SLOT: Anim = {
  name: "qms-m0",
  frames: frames("qms-m0", [
    ["0%,15%", "opacity: 1;"],
    ["17%,73%", "opacity: 0.3;"],
    ["76%,94%", "opacity: 1;"],
    ["96%,100%", "opacity: 0.3;"],
  ]),
};

const SWITCH_CSS = motionCss(15, [
  lit("qms-s1", 4, 0.3),
  travel("qms-t1", 9, 39),
  lit("qms-s2", 13, 0.3),
  travel("qms-t2", 18, 39),
  lit("qms-s3", 22, 0.3),
  travel("qms-t3", 27, 0, 42),
  ...CHECKS.map((_, i) => lit(`qms-c${i}`, 31 + i * 4, 0.3)),
  travel("qms-tpass", 56, 0, 62),
  lit("qms-pass", 60, 0.3),
  travel("qms-tfail", 70, 0, 62),
  lit("qms-fail", 74, 0.3),
  travel("qms-tback", 81, 218),
  OLD_MODEL_SLOT,
  inWindow("qms-m1", 17, 21),
  inWindow("qms-m2", 24, 72),
]);

const STEPS = [
  { n: 1, x: 20, title: "Dave stops", sub: "new work waits" },
  { n: 2, x: 313, title: "Old model stops", sub: "any answer is cut off" },
  { n: 3, x: 606, title: "New one loads", sub: "nothing downloads" },
] as const;

export function QwenMuseSwitchSequenceDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "One tap runs the whole switch. Dave and the old model stop, the new model loads and has to pass six checks, then Dave comes back. If a check fails, the old model and its settings return on their own. Only one model is in memory at a time."
      }
    >
      <EditorialFrame
        id="qmv-switch"
        w={880}
        h={616}
        eyebrow="One Tap, Then This"
        chips={[{ label: "One model at a time", accent: "amber" }]}
        footerRight="A failed check undoes itself"
      >
        <MotionStyle css={SWITCH_CSS} />

        {STEPS.map((s) => (
          <g key={s.n} className={`qms-s${s.n}`}>
            <NodePanel x={s.x} y={62} w={254} h={90} accent="cyan" title={s.title} titleSize={18} sub={[s.sub]} subSize={14} />
            <StepBadge cx={s.x + 24} cy={84} n={s.n} accent="cyan" />
          </g>
        ))}
        <FlowLine id="qmv-switch" d="M274,107 L313,107" accent="cyan" width={2} />
        <FlowLine id="qmv-switch" d="M567,107 L606,107" accent="cyan" width={2} />
        <FlowLine id="qmv-switch" d="M733,152 L733,194" accent="cyan" width={2} />

        {/* Six checks */}
        <rect x={20} y={194} width={840} height={156} rx={10} className="fill-surface-2/80 stroke-amber-500" strokeWidth="2" />
        <rect x={20} y={194} width={840} height={156} rx={10} className="fill-amber-500/[0.06]" />
        <StepBadge cx={44} cy={218} n={4} accent="amber" />
        <text x={66} y={224} className="fill-warning font-heading font-semibold" style={{ fontSize: 18 }}>
          It must pass six checks
        </text>
        {CHECKS.map((label, i) => {
          const x = 34 + (i % 3) * 275;
          const y = 240 + Math.floor(i / 3) * 46;
          return (
            <g key={label} className={`qms-c${i}`}>
              <rect x={x} y={y} width={262} height={38} rx={7} className="fill-surface-1 stroke-amber-500/40" />
              <path d={`M${x + 14},${y + 20} l5,5 l9,-11`} className="stroke-emerald-500" strokeWidth="2.5" fill="none" />
              <text x={x + 38} y={y + 24} className="fill-foreground font-mono" style={{ fontSize: 14 }}>
                {label}
              </text>
            </g>
          );
        })}
        <text x={846} y={224} textAnchor="end" className="fill-muted-foreground font-mono" style={{ fontSize: 13 }}>
          only photos fail? kept, photos off
        </text>

        {/* Outcomes */}
        <FlowLine id="qmv-switch" d="M175,350 L175,414" accent="red" width={2} />
        <text x={188} y={388} className="fill-destructive font-mono font-semibold" style={{ fontSize: 14 }}>
          any check fails
        </text>
        <FlowLine id="qmv-switch" d="M705,350 L705,414" accent="emerald" width={2} />
        <text x={692} y={388} textAnchor="end" className="fill-success font-mono font-semibold" style={{ fontSize: 14 }}>
          all six pass
        </text>
        <g className="qms-fail">
          <NodePanel x={20} y={414} w={310} h={86} accent="red" emphasis title="Old model comes back" titleSize={18} sub={["with its old settings"]} subSize={14} />
        </g>
        <FlowLine id="qmv-switch" d="M330,457 L550,457" accent="red" dashed width={2} />
        <text x={440} y={446} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 14 }}>
          then
        </text>
        <g className="qms-pass">
          <NodePanel x={550} y={414} w={310} h={86} accent="emerald" emphasis title="Dave comes back" titleSize={18} sub={["on the loaded model"]} subSize={14} />
          <StepBadge cx={574} cy={436} n={5} accent="emerald" />
        </g>

        {/* Memory */}
        <text x={20} y={546} className="fill-foreground font-heading font-semibold" style={{ fontSize: 16 }}>
          In memory:
        </text>
        {["old model", "nothing", "new model"].map((label, i) => (
          <g key={label} className={`qms-m${i}`}>
            <rect x={150 + i * 250} y={520} width={210} height={42} rx={8} className="fill-surface-2/80 stroke-primary/60" strokeWidth="1.5" strokeDasharray={i === 1 ? "6 4" : undefined} />
            <text x={255 + i * 250} y={546} textAnchor="middle" className="fill-foreground font-mono" style={{ fontSize: 14 }}>
              {label}
            </text>
          </g>
        ))}
        <FlowLine id="qmv-switch" d="M360,541 L400,541" accent="primary" />
        <FlowLine id="qmv-switch" d="M610,541 L650,541" accent="primary" />

        <Pulse x={274} y={107} cls="qms-t1" accent="cyan" />
        <Pulse x={567} y={107} cls="qms-t2" accent="cyan" />
        <Pulse x={733} y={152} cls="qms-t3" accent="cyan" />
        <Pulse x={705} y={350} cls="qms-tpass" accent="emerald" />
        <Pulse x={175} y={350} cls="qms-tfail" accent="red" />
        <Pulse x={330} y={457} cls="qms-tback" accent="red" />
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Points per task (static)                                         */
/* ------------------------------------------------------------------ */

const TASKS = [
  { name: "Power cut", note: "survive power loss", q: "29.2", m: "25.0" },
  { name: "Slow wave", note: "30,000 orders, fast", q: "58.3", m: "37.5" },
  { name: "Lots", note: "one whole feature", q: "45.8", m: "65.3" },
  { name: "Sheet", note: "spreadsheet engine", q: "13.3", m: "44.0" },
  { name: "Backlog", note: "ten small tickets", q: "40.7", m: "100" },
  { name: "Lost notes", note: "sync timing bugs", q: "42.3", m: "43.6" },
] as const;

const BAR_X = 232;
const PT = 5.6;

export function QwenMuseTaskPointsDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Test two, mean points per task over three runs, out of 100. Qwen4 scored higher on two tasks and Muse on four, one of them by 1.3 points."
      }
    >
      <EditorialFrame
        id="qmv-tasks"
        w={880}
        h={548}
        eyebrow="Points per Task"
        chips={[{ label: "Mean of 3 runs", accent: "primary" }]}
        footerRight="Test two · local results"
      >
        <rect x={BAR_X} y={60} width={14} height={14} rx={3} className="fill-cyan-500" />
        <text x={BAR_X + 22} y={73} className="fill-foreground font-mono" style={{ fontSize: 14 }}>
          Qwen4 35B
        </text>
        <rect x={BAR_X + 140} y={60} width={14} height={14} rx={3} className="fill-violet-500" />
        <text x={BAR_X + 162} y={73} className="fill-foreground font-mono" style={{ fontSize: 14 }}>
          Muse Glimmer 1.5
        </text>

        {[0, 25, 50, 75, 100].map((p) => (
          <g key={p}>
            <line x1={BAR_X + p * PT} y1={86} x2={BAR_X + p * PT} y2={476} className="stroke-foreground/10" />
            <text x={BAR_X + p * PT} y={496} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 13 }}>
              {p}
            </text>
          </g>
        ))}

        {TASKS.map((t, i) => {
          const y = 90 + i * 65;
          return (
            <g key={t.name}>
              {i % 2 === 0 && <rect x={16} y={y} width={848} height={61} rx={8} className="fill-foreground/[0.035]" />}
              <text x={30} y={y + 27} className="fill-foreground font-heading font-semibold" style={{ fontSize: 18 }}>
                {t.name}
              </text>
              <text x={30} y={y + 47} className="fill-muted-foreground font-mono" style={{ fontSize: 13 }}>
                {t.note}
              </text>
              <rect x={BAR_X} y={y + 7} width={Number(t.q) * PT} height={22} rx={4} className="fill-cyan-500" />
              <text x={BAR_X + Number(t.q) * PT + 9} y={y + 23} className="fill-foreground font-mono font-semibold" style={{ fontSize: 14 }}>
                {t.q}
              </text>
              <rect x={BAR_X} y={y + 32} width={Number(t.m) * PT} height={22} rx={4} className="fill-violet-500" />
              <text x={BAR_X + Number(t.m) * PT + 9} y={y + 48} className="fill-foreground font-mono font-semibold" style={{ fontSize: 14 }}>
                {t.m}
              </text>
            </g>
          );
        })}
      </EditorialFrame>
    </DiagramLightbox>
  );
}
