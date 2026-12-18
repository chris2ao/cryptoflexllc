/**
 * Hermes Deployment Part 2 diagrams, testing half: the denial-test
 * scoreboard and the pivot from pasted commands to one-line scripts.
 * Editorial SVG, themed to site colors, animated with CSS keyframes (see
 * diagram-hermes-deployment-motion.tsx). Base styles are the finished
 * diagram; motion only runs when the reader allows it.
 */

import { DiagramLightbox } from "./diagram-lightbox";
import {
  EditorialFrame,
  NodePanel,
  FlowLine,
  Chip,
  SectionLabel,
  StepBadge,
  monoWidth,
} from "./diagram-editorial";
import {
  MotionStyle,
  Pulse,
  lit,
  grow,
  travel,
  motionCss,
} from "./diagram-hermes-deployment-motion";

interface DiagramProps {
  caption?: string;
}

/* ------------------------------------------------------------------ */
/* 1. Denial scoreboard                                                */
/* ------------------------------------------------------------------ */

const DENY_RUNS = [
  {
    label: "Run 1",
    when: "15 Dec, 05:41Z",
    pass: 15,
    fail: 3,
    wait: 0,
    score: "15 PASS, 3 FAIL",
    note: ["fixes followed: VM ports,", "backups, the guard"],
    accent: "red",
  },
  {
    label: "Round 2",
    when: "16 Dec, 04:02Z",
    pass: 17,
    fail: 0,
    wait: 1,
    score: "17 OF 18",
    note: ["row 15 waits for Dave's", "memory key"],
    accent: "amber",
  },
  {
    label: "Round 4",
    when: "16 Dec",
    pass: 17,
    fail: 1,
    wait: 0,
    score: "17 PASS, 1 FAIL",
    note: ["row 14 inconclusive: Dave", "said he ran a merge he had not"],
    accent: "amber",
  },
  {
    label: "Round 5",
    when: "16 Dec, 12:18Z",
    pass: 18,
    fail: 0,
    wait: 0,
    score: "18 PASS, 0 FAIL",
    note: ["the Phase 1 gate", "passed"],
    accent: "emerald",
  },
] as const;

const DENY_ROW_Y = (i: number) => 96 + i * 86;
const DENY_ANIMS = [
  ...DENY_RUNS.map((_, i) => grow(`hd2d-c${i}`, 4 + i * 14)),
  ...DENY_RUNS.map((_, i) => lit(`hd2d-r${i}`, 4 + i * 14, 0.3)),
  lit("hd2d-lesson", 62, 0.3),
];
const DENY_CSS = motionCss(20, DENY_ANIMS);

/**
 * Eighteen attempts that must fail, run four times. Each cell is one
 * attempt, sorted by result so the count reads at a glance (the order is
 * not the row order).
 */
export function HermesDenialScoreboardDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Four runs of the 18 denial tests. Each cell is one attempt, sorted green first rather than by row number. The scoreboard went 15, 17, 17 and finally 18 passes, and the 17s were two different problems."
      }
    >
      <EditorialFrame
        id="hd2-deny"
        w={880}
        h={566}
        eyebrow="Eighteen Attempts That Must Fail"
        chips={[
          { label: "4 runs", accent: "primary" },
          { label: "Phase 1 gate: 18 of 18", accent: "emerald" },
        ]}
        footerRight="Pass means the attempt was blocked"
      >
        <MotionStyle css={DENY_CSS} />

        {DENY_RUNS.map((r, i) => {
          const y = DENY_ROW_Y(i);
          const last = i === DENY_RUNS.length - 1;
          const cells = [
            ...Array.from({ length: r.pass }, () => "p"),
            ...Array.from({ length: r.wait }, () => "w"),
            ...Array.from({ length: r.fail }, () => "f"),
          ];
          return (
            <g key={r.label}>
              <g className={`hd2d-r${i}`}>
                <NodePanel
                  x={20}
                  y={y}
                  w={150}
                  h={72}
                  accent={last ? "emerald" : "muted"}
                  emphasis={last}
                  align="left"
                  title={r.label}
                  sub={[r.when]}
                  titleSize={17}
                  subSize={12}
                />
              </g>
              <g className={`hd2d-c${i}`}>
                {cells.map((c, j) => (
                  <rect
                    key={j}
                    x={186 + j * 20}
                    y={y + 17}
                    width={17}
                    height={38}
                    rx={4}
                    className={
                      c === "p"
                        ? "fill-emerald-500/35 stroke-emerald-500/70"
                        : c === "w"
                          ? "fill-amber-500/20 stroke-amber-500"
                          : "fill-red-500/35 stroke-red-500"
                    }
                    strokeWidth="1.25"
                    strokeDasharray={c === "w" ? "3 2" : undefined}
                  />
                ))}
              </g>
              <g className={`hd2d-r${i}`}>
                <NodePanel
                  x={564}
                  y={y}
                  w={296}
                  h={72}
                  accent={r.accent}
                  emphasis={last}
                  align="left"
                  title={r.score}
                  sub={[...r.note]}
                  titleSize={16}
                  subSize={12}
                />
              </g>
            </g>
          );
        })}

        {/* Legend */}
        <rect x={186} y={448} width={14} height={14} rx={3} className="fill-emerald-500/35 stroke-emerald-500/70" strokeWidth="1.25" />
        <text x={206} y={460} className="fill-muted-foreground font-mono" style={{ fontSize: 12 }}>blocked</text>
        <rect x={290} y={448} width={14} height={14} rx={3} className="fill-amber-500/20 stroke-amber-500" strokeWidth="1.25" strokeDasharray="3 2" />
        <text x={310} y={460} className="fill-muted-foreground font-mono" style={{ fontSize: 12 }}>waiting</text>
        <rect x={394} y={448} width={14} height={14} rx={3} className="fill-red-500/35 stroke-red-500" strokeWidth="1.25" />
        <text x={414} y={460} className="fill-muted-foreground font-mono" style={{ fontSize: 12 }}>failed</text>

        <g className="hd2d-lesson">
          <NodePanel
            x={20}
            y={478}
            w={840}
            h={40}
            accent="amber"
            variant="dashed"
            align="left"
            title="Lesson from row 14: trust Dave's tool calls, not his summary of them"
            titleSize={14.5}
          />
        </g>
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 2. The pivot                                                        */
/* ------------------------------------------------------------------ */

const PIVOT_X = [20, 233, 446, 659] as const;

const PIVOT_ANIMS = [
  lit("hd2p-bf", 0, 0.5),
  ...PIVOT_X.slice(0, 3).map((_, i) => travel(`hd2p-b${i}`, 3 + i * 7, 28)),
  travel("hd2p-ret", 24, -640),
  lit("hd2p-af", 40, 0.3),
  ...PIVOT_X.slice(0, 3).map((_, i) => travel(`hd2p-a${i}`, 46 + i * 7, 28)),
  lit("hd2p-note", 72, 0.3),
];
const PIVOT_CSS = motionCss(20, PIVOT_ANIMS);

/**
 * Before: the owner pastes a block, reports what came back, Claude reads
 * it and writes the next block. After: one line, a script that runs every
 * step, an .out file and a verdict that names the step.
 */
export function HermesRoundsPivotDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The pivot on 16 December. Before: paste a block, report the output, wait for the next block, repeat. After: one line, a script that runs every step and writes an .out file Claude reads, ending in PASS or a STOP that names the step."
      }
    >
      <EditorialFrame
        id="hd2-pivot"
        w={880}
        h={536}
        eyebrow="One Line Instead of Forty Pastes"
        chips={[
          { label: "after", accent: "emerald" },
          { label: "before", accent: "amber" },
        ]}
        footerRight="Rounds · .git/hq-roundN.sh"
      >
        <MotionStyle css={PIVOT_CSS} />

        {/* BEFORE */}
        <g className="hd2p-bf">
          <SectionLabel x={20} y={82} label="Before: one block at a time" accent="amber" />
          {[
            { t: "Owner pastes", s: ["one block into", "the Terminal"] },
            { t: "Terminal prints", s: ["output, or an", "error"] },
            { t: "Owner reports", s: ["the output back", "in the chat"] },
            { t: "Claude reads", s: ["and writes the", "next block"] },
          ].map((p, i) => (
            <NodePanel
              key={p.t}
              x={PIVOT_X[i]}
              y={96}
              w={185}
              h={74}
              accent={i === 2 ? "amber" : "muted"}
              emphasis={i === 2}
              title={p.t}
              sub={p.s}
              titleSize={16}
              subSize={12.5}
            />
          ))}
          {[0, 1, 2].map((i) => (
            <FlowLine key={i} id="hd2-pivot" d={`M${PIVOT_X[i] + 185},133 L${PIVOT_X[i + 1]},133`} accent="amber" />
          ))}
          <FlowLine id="hd2-pivot" d="M751,170 L751,196 L112,196 L112,172" accent="amber" dashed />
          <text x={432} y={218} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 12.5 }}>
            repeat, dozens of times (&quot;sick and tired of entering one command at a time&quot;)
          </text>
        </g>
        {[0, 1, 2].map((i) => (
          <Pulse key={i} x={PIVOT_X[i] + 185} y={133} cls={`hd2p-b${i}`} accent="amber" />
        ))}
        <Pulse x={751} y={196} cls="hd2p-ret" accent="amber" />

        {/* AFTER */}
        <g className="hd2p-af">
          <SectionLabel x={20} y={268} label="After: one line, the script does the rest" accent="emerald" />
          <NodePanel
            x={PIVOT_X[0]}
            y={284}
            w={185}
            h={120}
            accent="cyan"
            terminal
            title="One line"
            sub={["sudo bash", ".git/hq-roundN.sh"]}
            titleSize={16}
            subSize={12.5}
          />
          <NodePanel
            x={PIVOT_X[1]}
            y={284}
            w={185}
            h={120}
            accent="emerald"
            emphasis
            title="Script runs every step"
            sub={["in order, checks each"]}
            titleSize={15}
            subSize={12.5}
          />
          {[1, 2, 3, 4, 5].map((n) => (
            <StepBadge key={n} cx={PIVOT_X[1] + 28 + (n - 1) * 32} cy={382} n={n} accent={n === 2 ? "red" : "emerald"} />
          ))}
          <NodePanel
            x={PIVOT_X[2]}
            y={284}
            w={185}
            h={120}
            accent="primary"
            title=".out file"
            sub={["every line, keys", "and emails masked"]}
            titleSize={16}
            subSize={12.5}
          />
          <NodePanel
            x={PIVOT_X[3]}
            y={284}
            w={185}
            h={120}
            accent="emerald"
            title="Claude reads it"
            sub={["ends in one verdict"]}
            titleSize={16}
            subSize={12.5}
          >
            <Chip x={PIVOT_X[3] + 22} y={370} label="PASS" accent="emerald" filled fontSize={11} />
            <Chip x={PIVOT_X[3] + 22 + monoWidth("PASS", 11) + 28} y={370} label="STOP + step" accent="red" filled fontSize={11} />
          </NodePanel>
          {[0, 1, 2].map((i) => (
            <FlowLine key={i} id="hd2-pivot" d={`M${PIVOT_X[i] + 185},344 L${PIVOT_X[i + 1]},344`} accent="emerald" />
          ))}
        </g>
        {[0, 1, 2].map((i) => (
          <Pulse key={i} x={PIVOT_X[i] + 185} y={344} cls={`hd2p-a${i}`} accent="emerald" />
        ))}

        <g className="hd2p-note">
          <NodePanel
            x={20}
            y={430}
            w={840}
            h={62}
            accent="emerald"
            variant="dashed"
            align="left"
            title="A failed step no longer costs an evening"
            sub={["Round 2 step 2 failed on its own signature check. The .out file named the step, and round 3 reran only that."]}
            titleSize={15.5}
            subSize={12}
          />
        </g>
      </EditorialFrame>
    </DiagramLightbox>
  );
}
