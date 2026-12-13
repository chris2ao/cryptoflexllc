/**
 * Hermes Deployment Part 1 diagrams, design half: the team and merge gate,
 * the containment layers and the phase roadmap. Editorial SVG, themed to
 * site colors, animated with CSS keyframes (see
 * diagrams-hermes-deployment-motion.tsx). The base styles are the finished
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
} from "./diagram-editorial";
import {
  MotionStyle,
  Pulse,
  lit,
  travel,
  showBetween,
  motionCss,
} from "./diagrams-hermes-deployment-motion";

interface DiagramProps {
  caption?: string;
}

/* ------------------------------------------------------------------ */
/* 1. The team and the merge gate                                      */
/* ------------------------------------------------------------------ */

const GATE_CHECKS = [
  "repo on allowlist",
  "author is Dave's bot",
  "base: default branch",
  "every check is green",
  "no .github/ changes",
  "no merge conflicts",
] as const;

const GATE_CHECK_X = (i: number) => 250 + (i % 3) * 202;
const GATE_CHECK_Y = (i: number) => 316 + Math.floor(i / 3) * 50;

const GATE_ANIMS = [
  travel("hd1g-p1", 3, 32),
  travel("hd1g-p2", 14, -32),
  lit("hd1g-gate", 20, 0.55),
  travel("hd1g-p3", 22, 0, 30),
  ...GATE_CHECKS.map((_, i) => lit(`hd1g-c${i}`, 28 + i * 7, 0.25)),
  travel("hd1g-p4", 70, -32),
  showBetween("hd1g-merged", 74, 94),
];
const GATE_CSS = motionCss(16, GATE_ANIMS);

/**
 * Dave opens a pull request on GitHub. Sgt Johnson asks the merge gate,
 * over MCP, to merge it. The gate runs six checks in code, then merges
 * pinned to the head SHA it checked. Jira is the shared board; Betty and
 * the owner sit off the PR path.
 */
export function HermesTeamMergeGateDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Dave opens the pull request. Sgt Johnson asks the gate to merge it over MCP. The gate, which holds the GitHub token Sgt never sees, runs six checks in code and merges pinned to the head SHA it checked."
      }
    >
      <EditorialFrame
        id="hd1-gate"
        w={880}
        h={550}
        eyebrow="Three Agents, One Merge Gate"
        chips={[
          { label: "3 agents", accent: "primary" },
          { label: "6 checks", accent: "amber" },
        ]}
        footerRight="Dave PR · Sgt asks · gate merges"
      >
        <MotionStyle css={GATE_CSS} />

        {/* Jira, the shared board */}
        <NodePanel
          x={20}
          y={62}
          w={840}
          h={46}
          accent="amber"
          align="left"
          title="Jira, the shared board"
          titleSize={17}
        >
          <Chip
            x={846}
            y={74}
            label="labels: for-dave"
            accent="amber"
            fontSize={11.5}
            anchor="end"
          />
        </NodePanel>
        <FlowLine id="hd1-gate" d="M113,108 L113,150" accent="amber" dashed />
        <FlowLine id="hd1-gate" d="M113,246 L113,276" accent="cyan" dashed />
        <FlowLine id="hd1-gate" d="M767,108 L767,150" accent="amber" dashed />

        {/* The PR path */}
        <NodePanel
          x={20}
          y={150}
          w={186}
          h={96}
          accent="cyan"
          title="Dave"
          sub={["developer agent", "local Qwen4, loopback"]}
          titleSize={17}
          subSize={12.5}
          terminal
        />
        <NodePanel
          x={238}
          y={150}
          w={186}
          h={96}
          accent="primary"
          emphasis
          title="GitHub"
          sub={["Dave's pull requests", "one PR per item"]}
          titleSize={17}
          subSize={12.5}
        />
        <g className="hd1g-gate">
          <NodePanel
            x={456}
            y={150}
            w={186}
            h={96}
            accent="amber"
            emphasis
            title="hermes-gate"
            sub={["root-owned service", "127.0.0.1:8770"]}
            titleSize={17}
            subSize={12.5}
          />
        </g>
        <NodePanel
          x={674}
          y={150}
          w={186}
          h={96}
          accent="violet"
          title="Sgt Johnson"
          sub={["project manager", "holds no GitHub token"]}
          titleSize={17}
          subSize={12.5}
        />

        <FlowLine id="hd1-gate" d="M206,198 L238,198" accent="cyan" width={2} />
        <FlowLine id="hd1-gate" d="M456,198 L424,198" accent="amber" width={2} />
        <FlowLine id="hd1-gate" d="M674,198 L642,198" accent="violet" width={2} />
        <StepBadge cx={222} cy={172} n={1} accent="cyan" />
        <StepBadge cx={440} cy={172} n={4} accent="amber" />
        <StepBadge cx={658} cy={172} n={2} accent="violet" />

        {/* The six checks */}
        <FlowLine id="hd1-gate" d="M549,246 L549,276" accent="amber" width={2} />
        <g>
          <rect
            x={238}
            y={276}
            width={622}
            height={140}
            rx={10}
            className="fill-surface-2/80 stroke-amber-500/50"
            strokeWidth="1.25"
          />
          <rect x={238} y={276} width={622} height={140} rx={10} className="fill-amber-500/[0.06]" />
          <StepBadge cx={266} cy={297} n={3} accent="amber" />
          <text
            x={290}
            y={303}
            className="fill-warning font-heading font-semibold"
            style={{ fontSize: 17 }}
          >
            pr_merge runs six checks itself
          </text>
          <Chip x={846} y={286} label="pinned to head SHA" accent="amber" filled fontSize={11} anchor="end" />
          {GATE_CHECKS.map((c, i) => (
            <g key={c} className={`hd1g-c${i}`}>
              <rect
                x={GATE_CHECK_X(i)}
                y={GATE_CHECK_Y(i)}
                width={196}
                height={38}
                rx={7}
                className="fill-surface-1/80 stroke-amber-500/40"
                strokeWidth="1"
              />
              <path
                d={`M${GATE_CHECK_X(i) + 11},${GATE_CHECK_Y(i) + 20} L${GATE_CHECK_X(i) + 16},${GATE_CHECK_Y(i) + 25} L${GATE_CHECK_X(i) + 25},${GATE_CHECK_Y(i) + 13}`}
                fill="none"
                className="stroke-emerald-500"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x={GATE_CHECK_X(i) + 34}
                y={GATE_CHECK_Y(i) + 24}
                className="fill-foreground font-mono"
                style={{ fontSize: 12.5 }}
              >
                {c}
              </text>
            </g>
          ))}
        </g>

        <NodePanel
          x={20}
          y={276}
          w={202}
          h={140}
          accent="cyan"
          title="Dave&apos;s caps"
          sub={["max_turns 150", "run budget 5400 s", "1 parallel cron job", "code_execution off"]}
          titleSize={17}
          subSize={12.5}
        />

        {/* Merged stamp under GitHub */}
        <g className="hd1g-merged">
          <Chip x={304} y={251} label="merged" accent="emerald" filled fontSize={10.5} />
        </g>

        {/* Off the PR path */}
        <SectionLabel x={20} y={440} label="Off the PR path" accent="muted" />
        <NodePanel
          x={20}
          y={450}
          w={410}
          h={52}
          accent="muted"
          variant="dashed"
          align="left"
          title="Betty"
          sub={["own profile, mail, calendar, Jira"]}
          titleSize={17}
          subSize={12.5}
        />
        <NodePanel
          x={450}
          y={450}
          w={410}
          h={52}
          accent="emerald"
          variant="dashed"
          align="left"
          title="You, on Telegram"
          sub={["one bot per agent, only you allowed"]}
          titleSize={17}
          subSize={12.5}
        />

        {/* Pulses */}
        <Pulse x={206} y={198} cls="hd1g-p1" accent="cyan" />
        <Pulse x={674} y={198} cls="hd1g-p2" accent="violet" />
        <Pulse x={549} y={246} cls="hd1g-p3" accent="amber" />
        <Pulse x={456} y={198} cls="hd1g-p4" accent="emerald" />
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Containment layers                                               */
/* ------------------------------------------------------------------ */

const LAYERS = [
  { t: "Branch protection on main", d: "PR and review rules, needs GitHub Pro", accent: "primary" },
  { t: "Merge gate", d: "six checks in code, Sgt holds no token", accent: "amber" },
  { t: "agent-watch", d: "every 5 min, iMessage alerts", accent: "primary" },
  { t: "pf loopback guard", d: "no reaching other users' localhost ports", accent: "primary" },
  { t: "Colima VM per agent", d: "Docker terminal backend", accent: "primary" },
  { t: "Root-owned config + SOUL.md", d: "chflags uchg, hash watcher", accent: "primary" },
  { t: "Own macOS user", d: "home at mode 700", accent: "primary" },
] as const;

/** Static class strings, one per layer accent (Tailwind purges fragments). */
const LAYER_CLASS = {
  primary: "fill-primary/[0.05] stroke-primary/45",
  amber: "fill-amber-500/[0.08] stroke-amber-500/70",
} as const;

const LAYER_TITLE = {
  primary: "fill-primary",
  amber: "fill-warning",
} as const;

const CONTAIN_ANIMS = [
  ...LAYERS.map((_, k) => lit(`hd1c-l${k}`, 10 + (6 - k) * 10, 0.3)),
  ...LAYERS.map((_, j) => travel(`hd1c-p${j}`, 6 + j * 10, 0, -34)),
];
const CONTAIN_CSS = motionCss(16, CONTAIN_ANIMS);

/**
 * Seven concentric layers around an untrusted agent. Each layer is
 * enforced by the OS, a root-owned script or a gate, never by a sentence
 * the agent can edit. An attempt pulse climbs from the agent outward and
 * lights each layer in turn.
 */
export function HermesContainmentLayersDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Seven layers around an untrusted agent. Each one is enforced by the OS, a root-owned script or a gate, never by a sentence in SOUL.md or MEMORY.md that the agent could edit."
      }
    >
      <EditorialFrame
        id="hd1-contain"
        w={880}
        h={490}
        eyebrow="Containment, Carried Over"
        chips={[
          { label: "7 layers", accent: "primary" },
          { label: "16 denial tests", accent: "emerald" },
        ]}
        footerRight="Enforced outside the agent"
      >
        <MotionStyle css={CONTAIN_CSS} />
        {LAYERS.map((layer, k) => {
          const x = 20 + 24 * k;
          const y = 62 + 34 * k;
          const w = 840 - 48 * k;
          const h = 378 - 46 * k;
          return (
            <g key={layer.t} className={`hd1c-l${k}`}>
              <rect
                x={x}
                y={y}
                width={w}
                height={h}
                rx={12}
                className={LAYER_CLASS[layer.accent]}
                strokeWidth="1.5"
              />
              <text
                x={x + 16}
                y={y + 23}
                className={`${LAYER_TITLE[layer.accent]} font-heading font-semibold`}
                style={{ fontSize: 16 }}
              >
                {layer.t}
              </text>
              <text
                x={x + w - 16}
                y={y + 23}
                textAnchor="end"
                className="fill-muted-foreground font-mono"
                style={{ fontSize: 12.5 }}
              >
                {layer.d}
              </text>
            </g>
          );
        })}
        <NodePanel
          x={188}
          y={300}
          w={504}
          h={56}
          accent="red"
          variant="dashed"
          emphasis
          title="The agent: Dave, Sgt Johnson or Betty"
          sub={["Dave's model has no model-side backstop"]}
          titleSize={16}
          subSize={12.5}
        />
        {LAYERS.map((_, j) => (
          <Pulse key={j} x={420} y={300 - 34 * j} cls={`hd1c-p${j}`} accent="red" r={4} />
        ))}
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Phase roadmap                                                    */
/* ------------------------------------------------------------------ */

const PHASES = [
  {
    title: "1. Foundation",
    sub: ["users, pinned Hermes", "sandboxes, config", "model, bake-off, gate"],
    gate: ["denial tests all PASS", "bake-off scored"],
    creds: "No real credentials",
  },
  {
    title: "2. Team live",
    sub: ["keys, bots, repos", "Jira access, all three", "smoke tests"],
    gate: ["every smoke test", "passes"],
    creds: "Real credentials",
  },
  {
    title: "3. Burn-in, adopt",
    sub: ["14 days of real work", "scorecards, probes", "one upgrade drill"],
    gate: ["decision records", "written"],
    creds: "Real credentials",
  },
  {
    title: "4. Memory layer",
    sub: ["Hindsight trial, only", "if built-in memory", "falls short"],
    gate: ["keep, swap or", "remove decision"],
    creds: "Real credentials",
  },
] as const;

const PHASE_X = (i: number) => 20 + i * 216;

const PHASE_ANIMS = [
  ...PHASES.flatMap((_, i) => {
    const a = 4 + i * 20;
    return [
      lit(`hd1p-ph${i}`, a, 0.3),
      lit(`hd1p-ga${i}`, a + 5, 0.3),
      lit(`hd1p-cr${i}`, a + 10, 0.3),
    ];
  }),
  ...[0, 1, 2].map((i) => travel(`hd1p-h${i}`, 4 + i * 20 + 14, 24)),
];
const PHASE_CSS = motionCss(16, PHASE_ANIMS);

/**
 * Four phases, one optional. Each phase has a gate that must pass before
 * the next begins, and the credentials row shows that only Phase 1 runs
 * without real keys.
 */
export function HermesPhaseRoadmapDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Four phases, each with a gate to leave it. Phase 1 needs no real credentials, which is why the plan could be rewritten twice in one day with nothing to clean up."
      }
    >
      <EditorialFrame
        id="hd1-phases"
        w={880}
        h={516}
        eyebrow="Four Phases, One Optional"
        chips={[
          { label: "4 phases", accent: "primary" },
          { label: "nothing installed yet", accent: "amber" },
        ]}
        footerRight="Gates, then credentials"
      >
        <MotionStyle css={PHASE_CSS} />
        {PHASES.map((p, i) => (
          <g key={p.title}>
            <g className={`hd1p-ph${i}`}>
              <NodePanel
                x={PHASE_X(i)}
                y={94}
                w={192}
                h={124}
                accent={i === 0 ? "emerald" : i === 3 ? "muted" : "cyan"}
                emphasis={i === 0}
                variant={i === 3 ? "dashed" : "solid"}
                title={p.title}
                sub={[...p.sub]}
                titleSize={17}
                subSize={12}
              />
              {i === 3 && (
                <Chip x={PHASE_X(i) + 184} y={102} label="optional" accent="amber" fontSize={10} anchor="end" />
              )}
            </g>
            <FlowLine
              id="hd1-phases"
              d={`M${PHASE_X(i) + 96},218 L${PHASE_X(i) + 96},246`}
              accent="amber"
            />
            <g className={`hd1p-ga${i}`}>
              <NodePanel
                x={PHASE_X(i)}
                y={246}
                w={192}
                h={84}
                accent="amber"
                title="Gate to leave"
                sub={[...p.gate]}
                titleSize={15}
                subSize={12}
              />
            </g>
            <FlowLine
              id="hd1-phases"
              d={`M${PHASE_X(i) + 96},330 L${PHASE_X(i) + 96},356`}
              accent={i === 0 ? "emerald" : "amber"}
            />
            <g className={`hd1p-cr${i}`}>
              <NodePanel
                x={PHASE_X(i)}
                y={356}
                w={192}
                h={44}
                accent={i === 0 ? "emerald" : "amber"}
                emphasis={i === 0}
                variant={i === 3 ? "dashed" : "solid"}
                title={p.creds}
                titleSize={15}
              />
            </g>
            {i < 3 && (
              <FlowLine
                id="hd1-phases"
                d={`M${PHASE_X(i) + 192},156 L${PHASE_X(i + 1)},156`}
                accent="cyan"
                width={2}
              />
            )}
          </g>
        ))}
        {[0, 1, 2].map((i) => (
          <Pulse key={i} x={PHASE_X(i) + 192} y={156} cls={`hd1p-h${i}`} accent="cyan" />
        ))}
        <NodePanel
          x={20}
          y={420}
          w={840}
          h={52}
          accent="emerald"
          align="left"
          title="Phase 1 needs no real credentials"
          sub={["so I could rewrite the plan twice in one day with nothing to clean up"]}
          titleSize={17}
          subSize={12.5}
        />
      </EditorialFrame>
    </DiagramLightbox>
  );
}
