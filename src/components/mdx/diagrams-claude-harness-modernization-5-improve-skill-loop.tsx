import { DiagramLightbox } from "./diagram-lightbox";

import {
  EditorialFrame,
  NodePanel,
  FlowLine,
  SectionLabel,
  StepBadge,
  Chip,
  elbowPath,
} from "./diagram-editorial";

import {
  MotionStyle,
  lit,
  motionCss,
  type Anim,
} from "./diagram-hermes-deployment-motion";

interface DiagramProps {
  caption?: string;
}

function frames(name: string, stops: [number, string][]): string {
  return `@keyframes ${name} { ${stops.map(([at, css]) => `${at}% { ${css} }`).join(" ")} }`;
}

/* 1. Conversation re-read */

const HEAD_TRAVEL = 292;
const SWEEP = 8;

function sweeps(name: string, count: number): Anim {
  const hidden = `opacity: 0; transform: translateY(0px);`;
  const stops: [number, string][] = [[0, hidden]];
  for (let i = 0; i < count; i++) {
    const at = 3 + i * SWEEP;
    stops.push(
      [at - 0.2, hidden],
      [at, "opacity: 1; transform: translateY(0px);"],
      [at + 7.2, `opacity: 1; transform: translateY(${HEAD_TRAVEL}px);`],
      [at + 7.4, `opacity: 0; transform: translateY(${HEAD_TRAVEL}px);`],
    );
  }
  stops.push([100, hidden]);
  return { name, frames: frames(name, stops), base: "0", extra: "animation-timing-function: linear;" };
}

const BEFORE_CALLS = Array.from({ length: 11 }, (_, i) => i);
const AFTER_CALLS = [0, 1];

const REREAD_CSS = motionCss(14, [
  sweeps("chl1-hb", 11),
  sweeps("chl1-ha", 2),
  ...BEFORE_CALLS.map((i) => lit(`chl1-b${i}`, 3 + i * SWEEP + 7, 0.25)),
  ...AFTER_CALLS.map((i) => lit(`chl1-a${i}`, 3 + i * SWEEP + 7, 0.25)),
]);

function Conversation({ x, sub, head, headCls }: { x: number; sub: string[]; head: string; headCls: string }) {
  return (
    <g>
      <rect x={x} y={104} width={190} height={300} rx={10} className="fill-surface-1 stroke-primary/60" strokeWidth="2" />
      {Array.from({ length: 23 }, (_, i) => (
        <rect key={i} x={x + 14} y={116 + i * 12.4} width={[162, 130, 150, 104][i % 4]} height={4} rx={2} className="fill-muted-foreground/25" />
      ))}
      <rect x={x + 16} y={206} width={158} height={96} rx={8} className="fill-surface-2 stroke-primary/40" />
      <text x={x + 95} y={232} textAnchor="middle" className="fill-foreground font-heading font-semibold" style={{ fontSize: 17 }}>
        Conversation
      </text>
      {sub.map((line, i) => (
        <text key={line} x={x + 95} y={260 + i * 20} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 13.5 }}>
          {line}
        </text>
      ))}
      <g className={headCls} opacity={0}>
        <rect x={x - 6} y={104} width={202} height={8} rx={4} className={head} />
      </g>
    </g>
  );
}

export function ConversationRereadDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Each call in the main session re-reads the conversation so far. The median full wrap-up made 11 calls, each re-reading about 246,000 tokens. The quick version makes 2, because one script does the mechanical work from a single plan."
      }
    >
      <EditorialFrame
        id="chl-reread"
        w={880}
        h={556}
        eyebrow="Every Call Re-reads It All"
        chips={[{ label: "At session end", accent: "amber" }]}
        footerRight="Fewer calls, fewer re-reads"
      >
        <MotionStyle css={REREAD_CSS} />

        <rect x={20} y={60} width={412} height={410} rx={12} className="fill-surface-2/60 stroke-amber-500/50" strokeWidth="1.5" />
        <rect x={448} y={60} width={412} height={410} rx={12} className="fill-surface-2/60 stroke-emerald-500/50" strokeWidth="1.5" />
        <SectionLabel x={40} y={86} label="Before: full wrap-up" accent="amber" fontSize={14} />
        <SectionLabel x={468} y={86} label="After: /wrap-up quick" accent="emerald" fontSize={14} />

        <Conversation x={40} sub={["about 246,000", "tokens"]} head="fill-amber-500" headCls="chl1-hb" />
        <Conversation x={468} sub={["read again", "on each call"]} head="fill-emerald-500" headCls="chl1-ha" />

        {BEFORE_CALLS.map((i) => (
          <g key={i} className={`chl1-b${i}`}>
            <rect x={250} y={104 + i * 27.8} width={162} height={22} rx={5} className="fill-amber-500/15 stroke-amber-500" />
            <text x={331} y={104 + i * 27.8 + 16} textAnchor="middle" className="fill-foreground font-mono" style={{ fontSize: 13 }}>
              call {i + 1}
            </text>
          </g>
        ))}

        {AFTER_CALLS.map((i) => (
          <g key={i} className={`chl1-a${i}`}>
            <rect x={678} y={104 + i * 48} width={162} height={40} rx={6} className="fill-emerald-500/15 stroke-emerald-500" />
            <text x={759} y={104 + i * 48 + 25} textAnchor="middle" className="fill-foreground font-mono" style={{ fontSize: 14 }}>
              call {i + 1}
            </text>
          </g>
        ))}
        <NodePanel
          x={678}
          y={206}
          w={162}
          h={198}
          accent="violet"
          terminal
          title="One script"
          titleSize={17}
          sub={["from one plan:", "changelog", "commits", "secret scan", "push", "memory"]}
          subSize={13}
        />

        <text x={226} y={432} textAnchor="middle" className="fill-warning font-heading font-semibold" style={{ fontSize: 17 }}>
          11 calls: about 2.7M tokens
        </text>
        <text x={226} y={454} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 12.5 }}>
          median of 40 past full runs
        </text>
        <text x={654} y={432} textAnchor="middle" className="fill-success font-heading font-semibold" style={{ fontSize: 17 }}>
          2 calls in the main session
        </text>
        <text x={654} y={454} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 12.5 }}>
          measured in a test project
        </text>

        <text x={440} y={498} textAnchor="middle" className="fill-foreground font-mono" style={{ fontSize: 13.5 }}>
          Real use so far: median 4 calls over 8 uses, against 7.5 before (all uses)
        </text>
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* 2. The nine-step loop */

type Stop = [number, number, number]; // percent, x, y

const TOKEN_PATH: Stop[] = [
  [2, 116, 182],
  [8, 116, 182],
  [11, 332, 182],
  [14, 332, 182],
  [17, 548, 182],
  [19, 548, 182],
  [22, 764, 182],
  [25, 764, 182],
  [27, 840, 220],
  [29, 840, 266],
  // three times round the inner loop
  [32, 160, 266],
  [36, 720, 266], [38, 720, 360], [42, 160, 360], [43, 160, 266],
  [47, 720, 266], [49, 720, 360], [53, 160, 360], [54, 160, 266],
  [58, 720, 266],
  [60, 840, 266],
  [63, 840, 388],
  [65, 764, 424],
  [71, 764, 424],
  [74, 548, 424],
  [79, 548, 424],
  [82, 332, 424],
  [87, 332, 424],
  [90, 116, 424],
  [96, 116, 424],
];

const TOKEN: Anim = {
  name: "chl2-token",
  frames: frames("chl2-token", [
    [0, "opacity: 0; transform: translate(116px, 182px);"],
    ...TOKEN_PATH.map(([at, x, y]): [number, string] => [at, `opacity: 1; transform: translate(${x}px, ${y}px);`]),
    [100, "opacity: 0; transform: translate(116px, 424px);"],
  ]),
  base: "0",
  extra: "animation-timing-function: linear;",
};

const LOOP_CSS = motionCss(20, [
  lit("chl2-s1", 3, 0.35),
  lit("chl2-s2", 11, 0.35),
  lit("chl2-s3", 17, 0.35),
  lit("chl2-s4", 22, 0.35),
  lit("chl2-s5", 29, 0.35),
  lit("chl2-s6", 65, 0.35),
  lit("chl2-s7", 74, 0.35),
  lit("chl2-s8", 82, 0.35),
  lit("chl2-s9", 90, 0.35),
  TOKEN,
]);

const TOP = [
  { n: 1, x: 20, title: "Study real use", sub: ["from session", "transcripts"], ask: false },
  { n: 2, x: 236, title: "One question", sub: ["what does better", "mean here?"], ask: true },
  { n: 3, x: 452, title: "List what survives", sub: ["every rule and stop,", "before any change"], ask: false },
  { n: 4, x: 668, title: "Collect cases", sub: ["from past sessions,", "seal some of them"], ask: false },
] as const;

const BOTTOM = [
  { n: 6, x: 668, title: "Fresh review", sub: ["independent, with the", "must-survive list"], ask: false },
  { n: 7, x: 452, title: "Final blind test", sub: ["on the sealed cases,", "after the review"], ask: false },
  { n: 8, x: 236, title: "Report", sub: ["one question: nothing", "goes live before yes"], ask: true },
  { n: 9, x: 20, title: "Remember", sub: ["keep cases, check back", "after ~10 real uses"], ask: false },
] as const;

const INNER = [
  { x: 60, title: "One idea", sub: "per version" },
  { x: 340, title: "Test it", sub: "on past cases" },
  { x: 620, title: "Keep or drop", sub: "keep it or throw it away" },
] as const;

function Step({ step, y }: { step: (typeof TOP)[number] | (typeof BOTTOM)[number]; y: number }) {
  return (
    <g className={`chl2-s${step.n}`}>
      <NodePanel
        x={step.x}
        y={y}
        w={192}
        h={116}
        accent={step.ask ? "amber" : "cyan"}
        emphasis={step.ask}
        title={step.title}
        titleSize={16}
        sub={[...step.sub]}
        subSize={12.5}
      />
      <StepBadge cx={step.x + 20} cy={y + 20} n={step.n} accent={step.ask ? "amber" : "cyan"} />
    </g>
  );
}

export function SkillImprovementLoopDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The nine steps of /improve-skill. You are asked once at the start (step 2) and once at the end (step 8). Step 5 repeats at most 10 times, and the run has a $25 ceiling."
      }
    >
      <EditorialFrame
        id="chl-loop"
        w={880}
        h={628}
        eyebrow="The /improve-skill Loop"
        chips={[
          { label: "Amber = asks you", accent: "amber" },
          { label: "$25 ceiling", accent: "violet" },
        ]}
        footerRight="Nothing live changes before the yes"
      >
        <MotionStyle css={LOOP_CSS} />

        {TOP.map((s) => (
          <Step key={s.n} step={s} y={66} />
        ))}
        {[212, 428, 644].map((x) => (
          <FlowLine key={x} id="chl-loop" d={`M${x},124 L${x + 24},124`} accent="cyan" width={2} />
        ))}
        <FlowLine id="chl-loop" d="M764,182 L764,220" accent="cyan" width={2} />

        <g className="chl2-s5">
          <rect x={20} y={220} width={840} height={168} rx={12} className="fill-surface-2/80 stroke-violet-500" strokeWidth="2" />
          <StepBadge cx={44} cy={244} n={5} accent="violet" />
          <text x={66} y={250} className="fill-foreground font-heading font-semibold" style={{ fontSize: 18 }}>
            The loop
          </text>
          {INNER.map((b) => (
            <g key={b.title}>
              <rect x={b.x} y={266} width={200} height={60} rx={8} className="fill-surface-1 stroke-violet-500/60" strokeWidth="1.5" />
              <text x={b.x + 100} y={292} textAnchor="middle" className="fill-foreground font-heading font-semibold" style={{ fontSize: 16 }}>
                {b.title}
              </text>
              <text x={b.x + 100} y={313} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 12.5 }}>
                {b.sub}
              </text>
            </g>
          ))}
          <FlowLine id="chl-loop" d="M260,296 L340,296" accent="violet" width={2} />
          <FlowLine id="chl-loop" d="M540,296 L620,296" accent="violet" width={2} />
          <FlowLine id="chl-loop" d={`${elbowPath(720, 326, 440, 360, "v")}`} accent="violet" width={2} arrow={false} />
          <FlowLine id="chl-loop" d={`${elbowPath(440, 360, 160, 326, "h")}`} accent="violet" width={2} />
          <text x={440} y={350} textAnchor="middle" className="fill-foreground font-mono" style={{ fontSize: 13.5 }}>
            again, at most 10 loops
          </text>
        </g>

        <FlowLine id="chl-loop" d="M764,388 L764,424" accent="cyan" width={2} />
        {BOTTOM.map((s) => (
          <Step key={s.n} step={s} y={424} />
        ))}
        {[668, 452, 236].map((x) => (
          <FlowLine key={x} id="chl-loop" d={`M${x},482 L${x - 24},482`} accent="cyan" width={2} />
        ))}
        <Chip x={267} y={548} label="Second question" accent="amber" fontSize={12} />
        <Chip x={275} y={189} label="First question" accent="amber" fontSize={11} />

        <g className="chl2-token" opacity={0}>
          <circle r={11} className="fill-primary/30" />
          <circle r={5.5} className="fill-primary" />
        </g>
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* 3. Sealed cases */

const CARD_X = [344, 412, 480];
const CARD_Y = 304;
const OPEN_Y = CARD_Y - 28;

function dealt(at: number, dx: number, dy: number): [number, string][] {
  return [
    [0, `opacity: 0; transform: translate(${dx}px, ${dy}px);`],
    [at, `opacity: 0; transform: translate(${dx}px, ${dy}px);`],
    [at + 1, `opacity: 1; transform: translate(${dx}px, ${dy}px);`],
    [at + 9, "opacity: 1; transform: translate(0px, 0px);"],
  ];
}

function practiceCard(i: number): Anim {
  const name = `chl3-p${i}`;
  return {
    name,
    frames: frames(name, [
      ...dealt(4 + i * 6, 412 - (56 + i * 68), 90 - CARD_Y),
      [96, "opacity: 1; transform: translate(0px, 0px);"],
      [100, "opacity: 0; transform: translate(0px, 0px);"],
    ]),
  };
}

function sealedCard(i: number): Anim {
  const name = `chl3-c${i}`;
  return {
    name,
    frames: frames(name, [
      ...dealt(7 + i * 6, 412 - CARD_X[i], 90 - OPEN_Y).map(([at, css]): [number, string] => [
        at,
        css.replace("translate(0px, 0px)", `translate(0px, ${CARD_Y - OPEN_Y}px)`),
      ]),
      [54, `opacity: 1; transform: translate(0px, ${CARD_Y - OPEN_Y}px);`],
      [61, "opacity: 1; transform: translate(0px, 0px);"],
      [96, "opacity: 1; transform: translate(0px, 0px);"],
      [100, "opacity: 0; transform: translate(0px, 0px);"],
    ]),
  };
}

const SEALED_CSS = motionCss(15, [
  ...[0, 1, 2].map(practiceCard),
  ...[0, 1, 2].map(sealedCard),
  {
    name: "chl3-shut",
    frames: frames("chl3-shut", [
      [0, "opacity: 1;"],
      [48, "opacity: 1;"],
      [52, "opacity: 0;"],
      [97, "opacity: 0;"],
      [100, "opacity: 1;"],
    ]),
    base: "0",
  },
  {
    name: "chl3-open",
    frames: frames("chl3-open", [
      [0, "opacity: 0;"],
      [48, "opacity: 0;"],
      [52, "opacity: 1;"],
      [97, "opacity: 1;"],
      [100, "opacity: 0;"],
    ]),
  },
  ...[0, 1, 2].map((i) => lit(`chl3-e${i}`, 66 + i * 8, 0.3)),
]);

function Card({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width={56} height={48} rx={6} className="fill-surface-1 stroke-primary" strokeWidth="1.5" />
      <rect x={x + 9} y={y + 10} width={38} height={4} rx={2} className="fill-primary/70" />
      <rect x={x + 9} y={y + 20} width={30} height={4} rx={2} className="fill-muted-foreground/50" />
      <rect x={x + 9} y={y + 30} width={34} height={4} rx={2} className="fill-muted-foreground/50" />
    </g>
  );
}

const SETS = [
  {
    x: 20,
    title: "Practice",
    lines: ["read in every loop"],
    proves: "Proves nothing",
    note: "it only steers",
    box: "fill-surface-2/80 stroke-primary/60",
    band: "fill-primary/10 stroke-primary/50",
    text: "fill-foreground",
  },
  {
    x: 308,
    title: "Sealed",
    lines: ["set aside by a script", "before anybody reads them"],
    proves: "Proves it is better",
    note: "opened once, one version",
    box: "fill-surface-2/80 stroke-amber-500",
    band: "fill-amber-500/10 stroke-amber-500/60",
    text: "fill-warning",
  },
  {
    x: 596,
    title: "Regression",
    lines: ["run on every later edit"],
    proves: "Proves nothing broke",
    note: "kept for good",
    box: "fill-surface-2/80 stroke-emerald-500",
    band: "fill-emerald-500/10 stroke-emerald-500/60",
    text: "fill-success",
  },
] as const;

export function SealedCasesDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Past sessions become three sets of test cases, and each may prove only one thing. A skill tuned on a case will do well on that case, so only cases nobody has read can show it got better."
      }
    >
      <EditorialFrame
        id="chl-sealed"
        w={880}
        h={500}
        eyebrow="Three Sets Of Cases"
        chips={[{ label: "One job each", accent: "amber" }]}
        footerRight="Tuned on it = no proof"
      >
        <MotionStyle css={SEALED_CSS} />

        <FlowLine id="chl-sealed" d="M152,150 L728,150" accent="cyan" width={2} arrow={false} />
        <FlowLine id="chl-sealed" d="M152,150 L152,176" accent="cyan" width={2} />
        <FlowLine id="chl-sealed" d="M440,128 L440,176" accent="cyan" width={2} />
        <FlowLine id="chl-sealed" d="M728,150 L728,176" accent="cyan" width={2} />
        <NodePanel x={320} y={62} w={240} h={66} accent="cyan" title="Past sessions" titleSize={17} sub={["become test cases"]} subSize={13} />

        {SETS.map((s) => (
          <g key={s.title}>
            <rect x={s.x} y={176} width={264} height={268} rx={12} className={s.box} strokeWidth="2" />
            <text x={s.x + 132} y={208} textAnchor="middle" className="fill-foreground font-heading font-semibold" style={{ fontSize: 19 }}>
              {s.title}
            </text>
            {s.lines.map((line, i) => (
              <text key={line} x={s.x + 132} y={231 + i * 18} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 13 }}>
                {line}
              </text>
            ))}
            <rect x={s.x + 12} y={388} width={240} height={48} rx={8} className={s.band} />
            <text x={s.x + 132} y={409} textAnchor="middle" className={`${s.text} font-heading font-semibold`} style={{ fontSize: 16 }}>
              {s.proves}
            </text>
            <text x={s.x + 132} y={427} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 12.5 }}>
              {s.note}
            </text>
          </g>
        ))}

        {/* Practice cards */}
        {[0, 1, 2].map((i) => (
          <g key={i} className={`chl3-p${i}`}>
            <Card x={56 + i * 68} y={CARD_Y} />
          </g>
        ))}

        {/* Later edits, each one runs the regression cases */}
        {[0, 1, 2].map((i) => (
          <g key={i} className={`chl3-e${i}`}>
            <rect x={612 + i * 80} y={CARD_Y - 14} width={72} height={58} rx={7} className="fill-surface-1 stroke-emerald-500" strokeWidth="1.5" />
            <text x={648 + i * 80} y={CARD_Y + 10} textAnchor="middle" className="fill-foreground font-mono" style={{ fontSize: 13 }}>
              edit
            </text>
            <text x={648 + i * 80} y={CARD_Y + 30} textAnchor="middle" className="fill-success font-mono font-semibold" style={{ fontSize: 13 }}>
              run
            </text>
          </g>
        ))}

        {/* Envelope: back, cards, front */}
        <g className="chl3-open">
          <path d="M328,330 L440,272 L552,330" className="fill-amber-500/10 stroke-amber-500" strokeWidth="2" />
        </g>
        {CARD_X.map((x, i) => (
          <g key={x} className={`chl3-c${i}`}>
            <Card x={x} y={OPEN_Y} />
          </g>
        ))}
        <rect x={328} y={330} width={224} height={48} rx={6} className="fill-surface-2 stroke-amber-500" strokeWidth="2" />
        <g className="chl3-shut" opacity={0}>
          <path d="M328,330 L440,358 L552,330" fill="none" className="stroke-amber-500" strokeWidth="2" />
          <circle cx={440} cy={358} r={11} className="fill-amber-500" />
        </g>

      </EditorialFrame>
    </DiagramLightbox>
  );
}
