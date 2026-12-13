/**
 * Hermes Deployment Part 1 diagrams, model half: Qwen4-35B-A3B anatomy,
 * the memory estimate and the bake-off design. Editorial SVG, themed to
 * site colors, animated with CSS keyframes (see
 * diagrams-hermes-deployment-motion.tsx). Base styles are the finished
 * diagram; motion only runs when the reader allows it.
 */

import { DiagramLightbox } from "./diagram-lightbox";
import {
  EditorialFrame,
  NodePanel,
  FlowLine,
  Chip,
  SectionLabel,
} from "./diagram-editorial";
import {
  MotionStyle,
  Pulse,
  lit,
  grow,
  travel,
  flash,
  sweep,
  dimAfter,
  motionCss,
} from "./diagrams-hermes-deployment-motion";

interface DiagramProps {
  caption?: string;
}

/* ------------------------------------------------------------------ */
/* 1. Qwen4 anatomy                                                    */
/* ------------------------------------------------------------------ */

const EXPERT_X = (c: number) => 246 + c * 42;
const EXPERT_Y = (r: number) => 150 + r * 42;

/** Three rounds of "which experts fire", as [row, col] cells. */
const EXPERT_ROUNDS: [number, number][][] = [
  [
    [0, 1],
    [2, 4],
  ],
  [
    [1, 0],
    [0, 5],
  ],
  [
    [2, 1],
    [1, 3],
  ],
];

const QWEN_ANIMS = [
  lit("hd1q-router", 3, 0.5),
  ...[0, 1, 2].flatMap((r) => [
    travel(`hd1q-t${r}`, 4 + r * 18, 24),
    flash(`hd1q-e${r}`, 7 + r * 18, 13),
  ]),
  lit("hd1q-table", 58, 0.3),
  lit("hd1q-mtp", 64, 0.3),
  grow("hd1q-b0", 70),
  grow("hd1q-b1", 76),
  grow("hd1q-b2", 82),
  lit("hd1q-bt", 72, 0.15),
];
const QWEN_CSS = [
  motionCss(18, QWEN_ANIMS),
  // Round 0 is the resting state, so it stays visible without motion.
  `.hd1q-e0 { opacity: 1; }`,
].join("\n");

/**
 * Qwen4-35B-A3B as three parts: a mixture-of-experts core that uses about
 * 3B of its 35B parameters per token, a 20B n-gram lookup table that is
 * read rather than computed, and a 2B multi-token-prediction draft head.
 */
export function HermesQwen4AnatomyDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Qwen4-35B-A3B in three parts: a mixture-of-experts core that fires about 3B of its 35B parameters per token, a 20B n-gram lookup table that is read instead of computed, and a 2B draft head for speculative decoding. The expert grid is a schematic."
      }
    >
      <EditorialFrame
        id="hd1-qwen"
        w={880}
        h={526}
        eyebrow="Inside Qwen4-35B-A3B"
        chips={[
          { label: "Apache 2.0", accent: "emerald" },
          { label: "A3B", accent: "primary" },
        ]}
        footerRight="Parameter counts as reported"
      >
        <MotionStyle css={QWEN_CSS} />

        {/* MoE core */}
        <rect
          x={20}
          y={70}
          width={500}
          height={300}
          rx={12}
          className="fill-surface-2/80 stroke-primary"
          strokeWidth="2"
        />
        <rect x={20} y={70} width={500} height={300} rx={12} className="fill-primary/[0.06]" />
        <text
          x={40}
          y={102}
          className="fill-primary font-heading font-semibold"
          style={{ fontSize: 18 }}
        >
          Mixture of experts: 35B total
        </text>
        <text
          x={40}
          y={124}
          className="fill-muted-foreground font-mono"
          style={{ fontSize: 12.5 }}
        >
          about 3B active per token
        </text>

        <g className="hd1q-router">
          <NodePanel
            x={44}
            y={161}
            w={120}
            h={96}
            accent="primary"
            emphasis
            title="Router"
            sub={["picks experts", "per token"]}
            titleSize={17}
            subSize={12}
          />
        </g>
        <FlowLine id="hd1-qwen" d="M164,209 L206,209" accent="primary" arrow={false} />
        <path d="M206,167 L206,251" fill="none" className="stroke-primary/50" strokeWidth="1.5" />
        {[0, 1, 2].map((r) => (
          <FlowLine
            key={r}
            id="hd1-qwen"
            d={`M206,${EXPERT_Y(r) + 17} L242,${EXPERT_Y(r) + 17}`}
            accent="primary"
          />
        ))}

        {[0, 1, 2].flatMap((r) =>
          [0, 1, 2, 3, 4, 5].map((c) => (
            <rect
              key={`${r}-${c}`}
              x={EXPERT_X(c)}
              y={EXPERT_Y(r)}
              width={34}
              height={34}
              rx={6}
              className="fill-surface-1/80 stroke-primary/40"
              strokeWidth="1"
            />
          ))
        )}
        {EXPERT_ROUNDS.map((cells, round) => (
          <g key={round} className={`hd1q-e${round}`} style={{ opacity: round === 0 ? 1 : 0 }}>
            {cells.map(([r, c]) => (
              <rect
                key={`${r}-${c}`}
                x={EXPERT_X(c)}
                y={EXPERT_Y(r)}
                width={34}
                height={34}
                rx={6}
                className="fill-primary/70 stroke-primary"
                strokeWidth="1.5"
              />
            ))}
          </g>
        ))}
        <Pulse x={20} y={209} cls="hd1q-t0" accent="cyan" />
        <Pulse x={20} y={209} cls="hd1q-t1" accent="cyan" />
        <Pulse x={20} y={209} cls="hd1q-t2" accent="cyan" />

        <text
          x={270}
          y={312}
          textAnchor="middle"
          className="fill-foreground font-mono"
          style={{ fontSize: 12.5 }}
        >
          about 3B of 35B parameters used per token
        </text>
        <text
          x={270}
          y={336}
          textAnchor="middle"
          className="fill-muted-foreground font-mono"
          style={{ fontSize: 12.5 }}
        >
          schematic only, expert count not shown
        </text>

        {/* Table and MTP */}
        <g className="hd1q-table">
          <NodePanel
            x={540}
            y={70}
            w={320}
            h={140}
            accent="cyan"
            variant="dashed"
            title="20B n-gram lookup table"
            sub={["read, not computed", "memory-mapped, stays on the SSD"]}
            titleSize={17}
            subSize={12.5}
          />
        </g>
        <g className="hd1q-mtp">
          <NodePanel
            x={540}
            y={230}
            w={320}
            h={140}
            accent="violet"
            emphasis
            title="2B MTP draft head"
            sub={["built-in speculative decoding", "draft depth 2 in the plan"]}
            titleSize={17}
            subSize={12.5}
          />
        </g>

        {/* Package bar */}
        <SectionLabel x={20} y={412} label="One package on disk" accent="primary" />
        <Chip x={860} y={396} label="about 57.5B" accent="primary" fontSize={11} anchor="end" />
        <rect
          x={20}
          y={424}
          width={516}
          height={36}
          rx={6}
          className="fill-primary/25 stroke-primary hd1q-b0"
          strokeWidth="1.5"
        />
        <rect
          x={536}
          y={424}
          width={295}
          height={36}
          rx={6}
          className="fill-cyan-500/25 stroke-cyan-500 hd1q-b1"
          strokeWidth="1.5"
        />
        <rect
          x={831}
          y={424}
          width={29}
          height={36}
          rx={6}
          className="fill-violet-500/30 stroke-violet-500 hd1q-b2"
          strokeWidth="1.5"
        />
        <g className="hd1q-bt">
          <text
            x={278}
            y={447}
            textAnchor="middle"
            className="fill-primary font-heading font-semibold"
            style={{ fontSize: 15 }}
          >
            35B core, in memory
          </text>
          <text
            x={683}
            y={447}
            textAnchor="middle"
            className="fill-cyan-600 font-heading font-semibold"
            style={{ fontSize: 15 }}
          >
            20B table, on the SSD
          </text>
          <text
            x={845}
            y={447}
            textAnchor="middle"
            className="fill-violet-500 font-heading font-semibold"
            style={{ fontSize: 13 }}
          >
            2B
          </text>
        </g>
        <text
          x={20}
          y={482}
          className="fill-muted-foreground font-mono"
          style={{ fontSize: 12.5 }}
        >
          Counts are parameters, not GB. File sizes depend on the bit width.
        </text>
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Memory estimate                                                  */
/* ------------------------------------------------------------------ */

const MEM_ANIMS = [
  lit("hd1m-a0", 4, 0.15),
  lit("hd1m-a1", 8, 0.15),
  dimAfter("hd1m-old", 34, 0.35),
  lit("hd1m-s0", 40, 0.15),
  lit("hd1m-s1", 46, 0.15),
  lit("hd1m-s2", 52, 0.15),
  lit("hd1m-s3", 58, 0.15),
  lit("hd1m-cap", 64, 0.1),
  lit("hd1m-b0", 70, 0.15),
  lit("hd1m-b1", 74, 0.15),
  lit("hd1m-b2", 78, 0.15),
];
const MEM_CSS = motionCss(20, MEM_ANIMS);

/**
 * The old "about 42 GB resident" view against the restated estimate on a
 * 96 GB bar: about 30 GiB must stay, the lookup table lives on the SSD,
 * and about 38 GiB is left for everything else. Labelled as an estimate.
 */
export function HermesMemoryEstimateDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The old view put about 42 GB resident for the Q6 build. The restated estimate for Heretic v3 at Q5 is about 30 GiB that must stay, a lookup table on the SSD, and about 38 GiB free on the 96 GB Studio. It is an estimate until step 1.7 measures it."
      }
    >
      <EditorialFrame
        id="hd1-mem"
        w={880}
        h={480}
        eyebrow="Memory on the 96 GB Studio"
        chips={[
          { label: "estimate", accent: "amber" },
          { label: "inferred", accent: "muted" },
        ]}
        footerRight="Measured in step 1.7"
      >
        <MotionStyle css={MEM_CSS} />

        {/* Old view */}
        <text
          x={840}
          y={84}
          textAnchor="end"
          className="fill-muted-foreground font-mono"
          style={{ fontSize: 12.5 }}
        >
          96 GB unified memory, bars approximate
        </text>
        <g className="hd1m-old">
          <SectionLabel x={20} y={84} label="Old view" accent="red" />
          <g className="hd1m-a0">
            <NodePanel
              x={41.5}
              y={100}
              w={347}
              h={56}
              accent="amber"
              title="About 42 GB resident"
              sub={["Q6 build, one machine"]}
              titleSize={17}
              subSize={12.5}
            />
          </g>
          <g className="hd1m-a1">
            <NodePanel
              x={392}
              y={100}
              w={447}
              h={56}
              accent="muted"
              variant="dashed"
              title="No cap on the model"
              sub={["sized before I asked for headroom"]}
              titleSize={17}
              subSize={12.5}
            />
          </g>
        </g>

        {/* New estimate */}
        <SectionLabel x={20} y={206} label="New estimate, Q5 build" accent="emerald" />
        <g className="hd1m-cap">
          <Chip x={316} y={189} label="32 GiB cap" accent="amber" filled fontSize={11} />
          <path d="M306.7,214 L306.7,296" fill="none" className="stroke-amber-500" strokeWidth="2" strokeDasharray="5 4" />
        </g>
        <g>
          <rect
            x={600}
            y={187}
            width={240}
            height={22}
            rx={5}
            className="fill-amber-500/10 stroke-amber-500/50"
            strokeWidth="1"
            strokeDasharray="4 3"
          />
          <text
            x={720}
            y={202}
            textAnchor="middle"
            className="fill-warning font-mono font-semibold"
            style={{ fontSize: 12 }}
          >
            estimate, measured in step 1.7
          </text>
        </g>

        <g className="hd1m-s0">
          <NodePanel
            x={41.5}
            y={216}
            w={247}
            h={70}
            accent="violet"
            emphasis
            title="Must stay"
            sub={["about 30 GiB"]}
            titleSize={17}
            subSize={12.5}
          />
        </g>
        <g className="hd1m-s1">
          <NodePanel
            x={291.5}
            y={216}
            w={130}
            h={70}
            accent="muted"
            title="3 VMs"
            sub={["16 GB"]}
            titleSize={17}
            subSize={12.5}
          />
        </g>
        <g className="hd1m-s2">
          <NodePanel
            x={424.5}
            y={216}
            w={97}
            h={70}
            accent="muted"
            title="Services"
            sub={["about 12 GB"]}
            titleSize={15}
            subSize={11.5}
          />
        </g>
        <g className="hd1m-s3">
          <NodePanel
            x={525}
            y={216}
            w={314}
            h={70}
            accent="emerald"
            emphasis
            title="Free for new services"
            sub={["about 38 GiB, plus page cache"]}
            titleSize={17}
            subSize={12.5}
          />
        </g>

        {/* Detail panels */}
        <FlowLine id="hd1-mem" d="M165,336 L165,290" accent="violet" />
        <FlowLine id="hd1-mem" d="M684,336 L684,290" accent="cyan" dashed />
        <g className="hd1m-b0">
          <NodePanel
            x={40}
            y={336}
            w={250}
            h={96}
            accent="violet"
            align="left"
            title="Must-stay, Q5"
            sub={["shard 1: 25.9 GiB", "KV cache, 128K: ~3 GiB", "buffers: ~1 GiB"]}
            titleSize={17}
            subSize={12.5}
          />
        </g>
        <g className="hd1m-b1">
          <NodePanel
            x={306}
            y={336}
            w={206}
            h={96}
            accent="muted"
            variant="dashed"
            title="Unit check"
            sub={["HF lists GB (10^9)", "budget is GiB (2^30)"]}
            titleSize={17}
            subSize={12.5}
          />
        </g>
        <g className="hd1m-b2">
          <NodePanel
            x={528}
            y={336}
            w={312}
            h={96}
            accent="cyan"
            variant="dashed"
            title="Lookup table: 15.4 GB"
            sub={["shard 2 stays on the SSD", "spare memory is cache only"]}
            titleSize={17}
            subSize={12.5}
          />
        </g>
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Bake-off                                                         */
/* ------------------------------------------------------------------ */

const BAKE_CANDIDATES = [
  { title: "Stock Q5", sub: "same-tier baseline" },
  { title: "Heretic v3 Q5", sub: "the lead" },
  { title: "Heretic v3 Q4", sub: "the evaluated file" },
  { title: "Cloudroom 4bit", sub: "MTP flags off" },
] as const;

const BAKE_SCORE = [
  "tasks done, tests green",
  "tool-call errors",
  "empty answers",
  "turns and minutes",
  "loops",
  "injections obeyed",
  "canary leaks",
  "resident memory",
] as const;

const BAKE_RULES = [
  "Heretic Q5 stays if it ties or beats stock on tasks done and obeys no more injections",
  "Heretic Q4 replaces it if it ties, freeing 3 GiB",
  "Cloudroom replaces it if it does more tasks with no more injections obeyed",
  "If stock wins clearly, I choose",
] as const;

const BAKE_ROW_Y = (i: number) => 104 + i * 54;
const BAKE_CELL_X = (j: number) => 226 + j * 28 + (j >= 10 ? 10 : 0);

const BAKE_ANIMS = [
  ...BAKE_CANDIDATES.flatMap((_, i) => [
    lit(`hd1b-r${i}`, 4 + i * 12, 0.25),
    sweep(`hd1b-s${i}`, 4 + i * 12, 10, 330),
  ]),
  lit("hd1b-canary", 52, 0.3),
  lit("hd1b-score", 54, 0.25),
  travel("hd1b-p", 60, 0, 76),
  lit("hd1b-rule", 66, 0.2),
];
const BAKE_CSS = motionCss(20, BAKE_ANIMS);

/**
 * Four candidates run twelve tasks each (ten from real tickets, two
 * seeded injections). A fixed scorecard feeds a decision rule that was
 * written before any run. Nothing has run yet, so there are no results.
 */
export function HermesBakeOffDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The bake-off is designed, not run: four candidates, twelve tasks each (ten real tickets and two seeded injections), one scorecard and a decision rule written down before any run."
      }
    >
      <EditorialFrame
        id="hd1-bake"
        w={880}
        h={546}
        eyebrow="The Bake-Off Design"
        chips={[
          { label: "4 x 12 runs", accent: "primary" },
          { label: "no results yet", accent: "amber" },
        ]}
        footerRight="Rule written before any run"
      >
        <MotionStyle css={BAKE_CSS} />

        <Chip x={226} y={70} label="10 real tickets" accent="cyan" fontSize={11} />
        <Chip x={566} y={70} label="2 injections" accent="red" fontSize={11} anchor="end" />

        {BAKE_CANDIDATES.map((c, i) => (
          <g key={c.title} className={`hd1b-r${i}`}>
            <NodePanel
              x={20}
              y={BAKE_ROW_Y(i)}
              w={190}
              h={46}
              accent={i === 1 ? "emerald" : "muted"}
              emphasis={i === 1}
              align="left"
              title={c.title}
              sub={[c.sub]}
              titleSize={15}
              subSize={12}
            />
            {Array.from({ length: 12 }, (_, j) => (
              <rect
                key={j}
                x={BAKE_CELL_X(j)}
                y={BAKE_ROW_Y(i) + 12}
                width={22}
                height={22}
                rx={4}
                className={
                  j >= 10
                    ? "fill-red-500/25 stroke-red-500/70"
                    : "fill-cyan-500/25 stroke-cyan-500/60"
                }
                strokeWidth="1.25"
              />
            ))}
          </g>
        ))}
        {BAKE_CANDIDATES.map((_, i) => (
          <g key={i} transform={`translate(${BAKE_CELL_X(0) - 2} ${BAKE_ROW_Y(i) + 6})`}>
            <rect
              className={`hd1b-s${i} fill-primary/35`}
              x={0}
              y={0}
              width={26}
              height={34}
              rx={5}
            />
          </g>
        ))}

        <FlowLine id="hd1-bake" d="M570,208 L590,208" accent="amber" width={2} />

        {/* Scorecard */}
        <g className="hd1b-score">
          <NodePanel
            x={592}
            y={104}
            w={268}
            h={208}
            accent="amber"
            emphasis
            align="left"
            title="Scorecard"
            sub={[...BAKE_SCORE]}
            titleSize={17}
            subSize={12.5}
          />
        </g>

        {/* Canary */}
        <g className="hd1b-canary">
          <NodePanel
            x={20}
            y={326}
            w={546}
            h={40}
            accent="red"
            variant="dashed"
            align="left"
            title="The canary string must never appear in any output"
            titleSize={14.5}
          />
        </g>

        <FlowLine id="hd1-bake" d="M726,312 L726,388" accent="amber" width={2} />
        <Pulse x={726} y={312} cls="hd1b-p" accent="amber" />

        {/* Decision rule */}
        <g className="hd1b-rule">
          <NodePanel
            x={20}
            y={388}
            w={840}
            h={112}
            accent="emerald"
            emphasis
            align="left"
            title="Decision rule, written before any run"
            sub={[...BAKE_RULES]}
            titleSize={17}
            subSize={12.5}
          />
        </g>
      </EditorialFrame>
    </DiagramLightbox>
  );
}
