/**
 * "Care and Feeding" blog post diagrams: the ten-month timeline of one
 * deleted line, where the chart prop went, the audit funnel, and the
 * signal lanes that never reached me. Editorial SVG, themed to site
 * colors, animated with CSS keyframes (see diagram-hermes-deployment-motion).
 * Base styles are the finished, fully lit diagram; animation only attaches
 * when the reader has not asked for reduced motion.
 */

import { DiagramLightbox } from "./diagram-lightbox";
import {
  EditorialFrame,
  NodePanel,
  FlowLine,
  Chip,
  SectionLabel,
  DIAGRAM_ACCENTS,
  type DiagramAccent,
} from "./diagram-editorial";
import {
  MotionStyle,
  motionCss,
  lit,
  grow,
  travel,
  sweep,
  Pulse,
} from "./diagram-hermes-deployment-motion";

interface DiagramProps {
  caption?: string;
}

/* ------------------------------------------------------------------ */
/* 1. Ten months, one missing line (animated timeline)                 */
/* ------------------------------------------------------------------ */

const TL_CYCLE = 16;
const TL_RAIL_X = 152;
const TL_Y0 = 70;
const TL_PITCH = 56;

interface TimelineRow {
  date: string;
  time?: string;
  accent: DiagramAccent;
  title: string;
  sub: string;
  chip: string;
  emphasis?: boolean;
  variant?: "solid" | "dashed";
}

const TL_ROWS: TimelineRow[] = [
  {
    date: "Feb 12",
    accent: "red",
    title: "Advisory published",
    sub: "CVE-2026-0969 · next-mdx-remote · code execution",
    chip: "High severity",
  },
  {
    date: "Feb 13",
    time: "03:22 UTC",
    accent: "emerald",
    title: "Patch ships with blockJS: false",
    sub: "5507ad8 · upgrade to 6.0.0 · the correct call",
    chip: "Patch",
  },
  {
    date: "Feb 13",
    time: "06:16 UTC",
    accent: "red",
    title: "The line is deleted",
    sub: "eccb247 · assumed false is the default · it is true",
    chip: "3 hours later",
    emphasis: true,
  },
  {
    date: "May 3 to 29",
    accent: "amber",
    title: "Three posts publish with chart props",
    sub: "3a6df98 · 9409959 · 48a84ac · stripped from day one, per git",
    chip: "Inferred",
    variant: "dashed",
  },
  {
    date: "Nov 26",
    accent: "red",
    title: "Oldest kept deployment is already broken",
    sub: "c9215ec · error boxes on all three posts",
    chip: "Measured",
  },
  {
    date: "Nov 28",
    accent: "muted",
    title: "CI goes red, for an unrelated reason",
    sub: "4a4160b · mobile test flags shared helper exports",
    chip: "Unrelated",
    variant: "dashed",
  },
  {
    date: "Dec 13",
    accent: "primary",
    title: "The audit",
    sub: "audit fixes, major upgrades, Mermaid removed",
    chip: "Audit",
  },
  {
    date: "Dec 14",
    accent: "emerald",
    title: "Old deployments overturn the diagnosis",
    sub: "the failure predates every change the audit made",
    chip: "Evidence",
    emphasis: true,
  },
];

const TL_ANIMS = TL_ROWS.map((_, i) => lit(`cfa-tl-r${i}`, 3 + i * 10, 0.25));
const TL_CSS = motionCss(TL_CYCLE, TL_ANIMS);

/**
 * Eight events from the February advisory to the December audit, down a
 * vertical rail. The three-hour gap is the emphasized pair; May is dashed
 * because it is inferred from git, and everything from Nov 26 onward was
 * measured on a live deployment.
 */
export function MissingLineTimelineDiagram({ caption }: DiagramProps) {
  const cy = (i: number) => TL_Y0 + i * TL_PITCH + 24;
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Ten months and one missing line. A February patch set blockJS to false, and a cleanup three hours later deleted it. Git history says the May charts were stripped from the day they published; that part is inferred, not measured. The error boxes are measured from November 26, the oldest deployment Vercel still keeps. The November 28 CI failure is a separate problem."
      }
    >
      <EditorialFrame
        id="cfa-tl"
        w={920}
        h={560}
        eyebrow="Ten Months, One Missing Line"
        chips={[
          { label: "Nov 26+: measured", accent: "red" },
          { label: "May: inferred", accent: "amber" },
        ]}
        footerRight="Feb 12 to Dec 14"
      >
        <MotionStyle css={TL_CSS} />

        {/* Rail: solid, dashed through the inferred May stretch, solid again */}
        <FlowLine id="cfa-tl" d={`M${TL_RAIL_X},${cy(0)} L${TL_RAIL_X},${cy(2)}`} accent="muted" arrow={false} />
        <FlowLine id="cfa-tl" d={`M${TL_RAIL_X},${cy(2)} L${TL_RAIL_X},${cy(4)}`} accent="amber" arrow={false} dashed />
        <FlowLine id="cfa-tl" d={`M${TL_RAIL_X},${cy(4)} L${TL_RAIL_X},${cy(7)}`} accent="muted" arrow={false} />

        {TL_ROWS.map((row, i) => {
          const a = DIAGRAM_ACCENTS[row.accent];
          const y = TL_Y0 + i * TL_PITCH;
          const mid = y + 24;
          const hollow = row.accent === "muted";
          return (
            <g key={row.title} className={`cfa-tl-r${i}`}>
              <text
                x={24}
                y={row.time ? mid - 1 : mid + 5}
                className="fill-foreground font-mono font-bold"
                style={{ fontSize: 14 }}
              >
                {row.date}
              </text>
              {row.time && (
                <text
                  x={24}
                  y={mid + 15}
                  className="fill-muted-foreground font-mono"
                  style={{ fontSize: 12 }}
                >
                  {row.time}
                </text>
              )}
              <circle
                cx={TL_RAIL_X}
                cy={mid}
                r={row.emphasis ? 8 : 6}
                className={hollow ? `fill-surface-1 ${a.stroke}` : a.fill}
                strokeWidth="2"
              />
              <FlowLine id="cfa-tl" d={`M${TL_RAIL_X + 9},${mid} L178,${mid}`} accent={row.accent} arrow={false} />
              <NodePanel
                x={180}
                y={y}
                w={716}
                h={48}
                accent={row.accent}
                emphasis={row.emphasis}
                variant={row.variant}
                align="left"
                title={row.title}
                sub={[row.sub]}
                titleSize={18}
                subSize={13.5}
              >
                <Chip
                  x={880}
                  y={mid - 12}
                  label={row.chip}
                  accent={row.accent}
                  filled={row.emphasis}
                  fontSize={11}
                  anchor="end"
                />
              </NodePanel>
            </g>
          );
        })}
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Where the chart went (animated, two lanes)                       */
/* ------------------------------------------------------------------ */

const CH_CYCLE = 14;
const CH_X = (i: number) => 24 + i * 180;
const CH_W = 152;
const CH_Y1 = 100;
const CH_Y2 = 268;
const CH_H = 96;

const CH_ANIMS = [
  lit("cfa-ch-a0", 2, 0.3),
  lit("cfa-ch-a1", 12, 0.3),
  lit("cfa-ch-a2", 22, 0.3),
  lit("cfa-ch-a3", 32, 0.3),
  lit("cfa-ch-a4", 42, 0.3),
  lit("cfa-ch-b0", 56, 0.3),
  lit("cfa-ch-b3", 68, 0.3),
  lit("cfa-ch-b4", 78, 0.3),
  travel("cfa-ch-pa0", 6, 180),
  travel("cfa-ch-pa1", 16, 180),
  travel("cfa-ch-pa2", 26, 180),
  travel("cfa-ch-pa3", 36, 180),
  travel("cfa-ch-pb0", 60, 3 * 180),
  travel("cfa-ch-pb3", 72, 180),
];
const CH_CSS = motionCss(CH_CYCLE, CH_ANIMS);

/**
 * Top lane is the real path: an MDX expression prop goes into serialize
 * with blockJS on, gets stripped, and the component receives undefined.
 * Bottom lane is the stand-in tests, which fed Mermaid text directly and
 * so never exercised the step that was broken.
 */
export function ChartLostInMdxDiagram({ caption }: DiagramProps) {
  const cy1 = CH_Y1 + CH_H / 2;
  const cy2 = CH_Y2 + CH_H / 2;
  const top = [
    { title: "MDX file", sub: ["chart={...}", "a JSX expression"], accent: "muted" as const },
    { title: "serialize", sub: ["blockJS: true", "the default"], accent: "amber" as const },
    { title: "Stripped", sub: ["prop removed", "silently"], accent: "red" as const },
    { title: "Component", sub: ["MermaidDiagram", "chart = undefined"], accent: "muted" as const },
  ];
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Where the chart went. In the real path the chart prop is a JSX expression, so serialize strips it and Mermaid receives undefined. Mermaid 11 reports reading 'replace' and Mermaid 12 reports reading 'length'. The scratch page and the Vite bundle handed Mermaid the text directly, skipped MDX, and passed."
      }
    >
      <EditorialFrame
        id="cfa-ch"
        w={920}
        h={500}
        eyebrow="Where the Chart Went"
        chips={[
          { label: "Same bug, v11 and v12", accent: "red" },
        ]}
        footerRight="MDX expression props"
      >
        <MotionStyle css={CH_CSS} />

        {/* Lane 1: the real path */}
        <SectionLabel x={24} y={84} label="Real path: through MDX" accent="red" />
        {top.map((n, i) => (
          <g key={n.title} className={`cfa-ch-a${i}`}>
            <NodePanel
              x={CH_X(i)}
              y={CH_Y1}
              w={CH_W}
              h={CH_H}
              accent={n.accent}
              emphasis={i === 2}
              title={n.title}
              sub={n.sub}
              titleSize={17}
              subSize={12.5}
            />
          </g>
        ))}
        <g className="cfa-ch-a4">
          <NodePanel
            x={CH_X(4)}
            y={CH_Y1}
            w={CH_W}
            h={CH_H}
            accent="red"
            emphasis
            title="Render error"
            sub={["v11: 'replace'", "v12: 'length'"]}
            titleSize={17}
            subSize={12.5}
          />
        </g>
        <FlowLine id="cfa-ch" d={`M${CH_X(0) + CH_W},${cy1} L${CH_X(1)},${cy1}`} accent="cyan" />
        <FlowLine id="cfa-ch" d={`M${CH_X(1) + CH_W},${cy1} L${CH_X(2)},${cy1}`} accent="amber" />
        <FlowLine id="cfa-ch" d={`M${CH_X(2) + CH_W},${cy1} L${CH_X(3)},${cy1}`} accent="red" dashed />
        <FlowLine id="cfa-ch" d={`M${CH_X(3) + CH_W},${cy1} L${CH_X(4)},${cy1}`} accent="red" />
        <Pulse x={CH_X(0) + CH_W / 2} y={cy1} cls="cfa-ch-pa0" accent="cyan" />
        <Pulse x={CH_X(1) + CH_W / 2} y={cy1} cls="cfa-ch-pa1" accent="amber" />
        <Pulse x={CH_X(2) + CH_W / 2} y={cy1} cls="cfa-ch-pa2" accent="red" />
        <Pulse x={CH_X(3) + CH_W / 2} y={cy1} cls="cfa-ch-pa3" accent="red" />

        {/* Lane 2: the stand-in tests */}
        <SectionLabel x={24} y={252} label="Stand-in tests: MDX skipped" accent="emerald" />
        <g className="cfa-ch-b0">
          <NodePanel
            x={CH_X(0)}
            y={CH_Y2}
            w={CH_W}
            h={CH_H}
            accent="emerald"
            title="Test harness"
            sub={["scratch page", "Vite bundle"]}
            titleSize={17}
            subSize={12.5}
          />
        </g>
        <NodePanel
          x={CH_X(1)}
          y={CH_Y2}
          w={CH_W}
          h={CH_H}
          variant="dashed"
          title="MDX"
          sub={["not involved"]}
          titleSize={17}
          subSize={12.5}
        />
        <NodePanel
          x={CH_X(2)}
          y={CH_Y2}
          w={CH_W}
          h={CH_H}
          variant="dashed"
          title="serialize"
          sub={["not involved"]}
          titleSize={17}
          subSize={12.5}
        />
        <g className="cfa-ch-b3">
          <NodePanel
            x={CH_X(3)}
            y={CH_Y2}
            w={CH_W}
            h={CH_H}
            accent="emerald"
            title="Mermaid"
            sub={["receives the", "chart text"]}
            titleSize={17}
            subSize={12.5}
          />
        </g>
        <g className="cfa-ch-b4">
          <NodePanel
            x={CH_X(4)}
            y={CH_Y2}
            w={CH_W}
            h={CH_H}
            accent="emerald"
            emphasis
            title="Tests pass"
            sub={["bypassed the bug"]}
            titleSize={17}
            subSize={12.5}
          />
        </g>
        <FlowLine id="cfa-ch" d={`M${CH_X(0) + CH_W},${cy2} L${CH_X(1)},${cy2}`} accent="emerald" dashed arrow={false} />
        <FlowLine id="cfa-ch" d={`M${CH_X(1) + CH_W},${cy2} L${CH_X(2)},${cy2}`} accent="emerald" dashed arrow={false} />
        <FlowLine id="cfa-ch" d={`M${CH_X(2) + CH_W},${cy2} L${CH_X(3)},${cy2}`} accent="emerald" dashed />
        <FlowLine id="cfa-ch" d={`M${CH_X(3) + CH_W},${cy2} L${CH_X(4)},${cy2}`} accent="emerald" />
        <Pulse x={CH_X(0) + CH_W / 2} y={cy2} cls="cfa-ch-pb0" accent="emerald" />
        <Pulse x={CH_X(3) + CH_W / 2} y={cy2} cls="cfa-ch-pb3" accent="emerald" />

        {/* Takeaway band */}
        <NodePanel
          x={24}
          y={394}
          w={872}
          h={62}
          accent="amber"
          emphasis
          align="left"
          title="They tested Mermaid, and Mermaid was not the broken part"
          sub={["the chart text was lost one step earlier, inside MDX"]}
          titleSize={17}
          subSize={12.5}
        >
          <Chip x={880} y={414} label="Wrong thing tested" accent="amber" filled fontSize={11} anchor="end" />
        </NodePanel>
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 3. The audit funnel (animated)                                      */
/* ------------------------------------------------------------------ */

const FN_CYCLE = 12;
const FN_COL = (i: number) => 24 + i * 331;
const FN_W = 210;
const FN_Y = 98;
const FN_H = 156;
const FN_SCALE = 170 / 24;

const FN_ANIMS = [
  lit("cfa-fn-p0", 2, 0.3),
  lit("cfa-fn-p1", 26, 0.3),
  lit("cfa-fn-p2", 50, 0.3),
  lit("cfa-fn-band", 70, 0.3),
  grow("cfa-fn-g0", 4),
  grow("cfa-fn-g1", 28),
  travel("cfa-fn-t0", 14, 331),
  travel("cfa-fn-t1", 38, 331),
];
const FN_CSS = motionCss(FN_CYCLE, FN_ANIMS);

/** Severity segments per stage: [label, count, fill class]. */
const FN_SEGMENTS = [
  [
    ["critical", 1, "fill-red-500"],
    ["high", 5, "fill-red-500/60"],
    ["moderate", 16, "fill-amber-500/70"],
    ["low", 2, "fill-foreground/30"],
  ],
  [
    ["high", 3, "fill-red-500/60"],
    ["moderate", 8, "fill-amber-500/70"],
    ["low", 2, "fill-foreground/30"],
  ],
] as const;

function SeverityBar({ x, y, stage, cls }: { x: number; y: number; stage: 0 | 1; cls: string }) {
  const segments = FN_SEGMENTS[stage];
  return (
    <g>
      <rect x={x} y={y} width={170} height={12} rx={3} className="fill-foreground/[0.06]" />
      <g className={cls}>
        {segments.map(([label, count, fill], i) => {
          const offset = segments
            .slice(0, i)
            .reduce((sum, seg) => sum + seg[1] * FN_SCALE, 0);
          return (
            <rect
              key={label}
              x={x + offset}
              y={y}
              width={count * FN_SCALE - 1}
              height={12}
              rx={2}
              className={fill}
            />
          );
        })}
      </g>
    </g>
  );
}

/**
 * 24 findings, 13 after npm audit fix, 0 after the one-shot major
 * upgrades, with the triage verdict (0 exploitable on this site) as the
 * band the three stages feed into.
 */
export function AuditFunnelDiagram({ caption }: DiagramProps) {
  const cy = FN_Y + FN_H / 2;
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The audit funnel. npm audit reported 24 findings. A plain npm audit fix brought that to 13, and the one-shot major upgrades brought it to zero. The triage in between read the code and found none of them exploitable on this site, so the patching was about severity, not exposure."
      }
    >
      <EditorialFrame
        id="cfa-fn"
        w={920}
        h={430}
        eyebrow="The Audit Funnel"
        chips={[
          { label: "Triage: 0 exploitable", accent: "primary" },
        ]}
        footerRight="npm audit, Dec 13"
      >
        <MotionStyle css={FN_CSS} />

        {/* Legend */}
        {[
          { x: 24, cls: "fill-red-500", label: "Critical or high" },
          { x: 200, cls: "fill-amber-500/70", label: "Moderate" },
          { x: 322, cls: "fill-foreground/30", label: "Low" },
        ].map((l) => (
          <g key={l.label}>
            <rect x={l.x} y={70} width={10} height={10} rx={2} className={l.cls} />
            <text
              x={l.x + 17}
              y={79}
              className="fill-muted-foreground font-mono"
              style={{ fontSize: 12.5 }}
            >
              {l.label}
            </text>
          </g>
        ))}

        {/* Stage 1 */}
        <g className="cfa-fn-p0">
          <NodePanel
            x={FN_COL(0)}
            y={FN_Y}
            w={FN_W}
            h={FN_H}
            accent="red"
            title="24 findings"
            sub={["1 critical · 5 high", "16 moderate · 2 low"]}
            titleSize={24}
            subSize={13}
          >
            <SeverityBar x={FN_COL(0) + 20} y={FN_Y + 16} stage={0} cls="cfa-fn-g0" />
            <Chip x={FN_COL(0) + 20} y={FN_Y + FN_H - 36} label="Before" accent="red" fontSize={11} />
          </NodePanel>
        </g>

        {/* Stage 2 */}
        <g className="cfa-fn-p1">
          <NodePanel
            x={FN_COL(1)}
            y={FN_Y}
            w={FN_W}
            h={FN_H}
            accent="amber"
            title="13 findings"
            sub={["3 high · 8 moderate", "2 low"]}
            titleSize={24}
            subSize={13}
          >
            <SeverityBar x={FN_COL(1) + 20} y={FN_Y + 16} stage={1} cls="cfa-fn-g1" />
            <Chip x={FN_COL(1) + 20} y={FN_Y + FN_H - 36} label="After audit fix" accent="amber" fontSize={11} />
          </NodePanel>
        </g>

        {/* Stage 3 */}
        <g className="cfa-fn-p2">
          <NodePanel
            x={FN_COL(2)}
            y={FN_Y}
            w={FN_W}
            h={FN_H}
            accent="emerald"
            emphasis
            title="0 findings"
            sub={["audit and --omit=dev", "both report zero"]}
            titleSize={24}
            subSize={13}
          >
            <rect
              x={FN_COL(2) + 20}
              y={FN_Y + 16}
              width={170}
              height={12}
              rx={3}
              className="fill-foreground/[0.06]"
            />
            <Chip x={FN_COL(2) + 20} y={FN_Y + FN_H - 36} label="After upgrades" accent="emerald" filled fontSize={11} />
          </NodePanel>
        </g>

        {/* Stage arrows with labels */}
        <FlowLine id="cfa-fn" d={`M${FN_COL(0) + FN_W},${cy} L${FN_COL(1)},${cy}`} accent="cyan" width={2} />
        <FlowLine id="cfa-fn" d={`M${FN_COL(1) + FN_W},${cy} L${FN_COL(2)},${cy}`} accent="amber" width={2} />
        {[
          { x: FN_COL(0) + FN_W + 60.5, a: "npm audit fix", b: "no --force" },
          { x: FN_COL(1) + FN_W + 60.5, a: "major upgrades", b: "one commit" },
        ].map((l) => (
          <g key={l.a}>
            <text x={l.x} y={cy - 26} textAnchor="middle" className="fill-foreground font-mono font-semibold" style={{ fontSize: 12.5 }}>
              {l.a}
            </text>
            <text x={l.x} y={cy - 10} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 12.5 }}>
              {l.b}
            </text>
          </g>
        ))}
        <Pulse x={FN_COL(0) + FN_W / 2} y={cy} cls="cfa-fn-t0" accent="cyan" />
        <Pulse x={FN_COL(1) + FN_W / 2} y={cy} cls="cfa-fn-t1" accent="amber" />

        {/* Fan-in to the triage verdict */}
        {[0, 1, 2].map((i) => (
          <FlowLine
            key={i}
            id="cfa-fn"
            d={`M${FN_COL(i) + FN_W / 2},${FN_Y + FN_H} L${FN_COL(i) + FN_W / 2},296`}
            accent="muted"
          />
        ))}
        <g className="cfa-fn-band">
          <NodePanel
            x={24}
            y={298}
            w={872}
            h={84}
            accent="primary"
            emphasis
            align="left"
            title="Exploitable on this site, per triage"
            sub={["read from the code, not a penetration test", "patched anyway: severity is not exposure"]}
            titleSize={18}
            subSize={13}
          >
            <text
              x={872}
              y={354}
              textAnchor="end"
              className="fill-primary font-heading font-bold"
              style={{ fontSize: 58 }}
            >
              0
            </text>
          </NodePanel>
        </g>
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Signals that never reached me (animated lanes)                   */
/* ------------------------------------------------------------------ */

const SL_CYCLE = 14;
const SL_X0 = 250;
const SL_DAY = 31;
const SL_FIX = SL_X0 + 17 * SL_DAY;
const SL_END = 880;
const SL_LANES = [96, 176, 256];
const SL_H = 64;

const SL_ANIMS = [
  lit("cfa-sl-l0", 6, 0.25),
  lit("cfa-sl-l1", 10, 0.25),
  lit("cfa-sl-l2", 14, 0.25),
  lit("cfa-sl-fix", 56, 0.25),
  lit("cfa-sl-note", 70, 0.25),
  sweep("cfa-sl-cursor", 8, 44, SL_FIX - SL_X0),
];
const SL_CSS = motionCss(SL_CYCLE, SL_ANIMS);

/**
 * Three lanes on one shared date axis: the GitHub CI check was red,
 * Vercel deployed every commit regardless, and the live diagrams showed
 * error boxes behind green deploys. None of the three raised an alert.
 */
export function SignalLanesDiagram({ caption }: DiagramProps) {
  const axis = [
    { x: SL_X0, label: "Nov 26", anchor: "end" as const, dx: -5 },
    { x: SL_X0 + 2 * SL_DAY, label: "Nov 28", anchor: "start" as const, dx: 5 },
    { x: SL_FIX, label: "Dec 13", anchor: "middle" as const, dx: 0 },
  ];
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Signals that never reached me. GitHub CI was red from November 28 to December 13, Vercel deployed every commit anyway, and the diagrams showed error boxes behind green deploys from at least November 26. Nothing sent an alert, so each one was found by looking."
      }
    >
      <EditorialFrame
        id="cfa-sl"
        w={920}
        h={488}
        eyebrow="Signals That Never Reached Me"
        chips={[
          { label: "3 lanes, 0 alerts", accent: "red" },
        ]}
        footerRight="Nov 26 to Dec 13"
      >
        <MotionStyle css={SL_CSS} />

        {/* Date axis and guides */}
        {axis.map((t) => (
          <g key={t.label}>
            <text
              x={t.x + t.dx}
              y={80}
              textAnchor={t.anchor}
              className="fill-foreground font-mono font-semibold uppercase"
              style={{ fontSize: 12.5, letterSpacing: "0.08em" }}
            >
              {t.label}
            </text>
            <line x1={t.x} y1={88} x2={t.x} y2={330} className="stroke-foreground/20" strokeWidth="1" strokeDasharray="3 4" />
          </g>
        ))}

        {/* Lane 1: GitHub CI */}
        <g className="cfa-sl-l0">
          <NodePanel x={24} y={SL_LANES[0]} w={170} h={SL_H} align="left" title="GitHub CI" sub={["ci check on main"]} titleSize={17} subSize={12.5} />
          <NodePanel
            x={SL_X0 + 2 * SL_DAY}
            y={SL_LANES[0] + 10}
            w={SL_FIX - (SL_X0 + 2 * SL_DAY) - 6}
            h={44}
            accent="red"
            align="left"
            title="Red on every main commit, 15 days"
            titleSize={16}
          />
        </g>

        {/* Lane 2: Vercel */}
        <g className="cfa-sl-l1">
          <NodePanel x={24} y={SL_LANES[1]} w={170} h={SL_H} align="left" title="Vercel" sub={["deploys from main"]} titleSize={17} subSize={12.5} />
          <NodePanel
            x={SL_X0}
            y={SL_LANES[1] + 10}
            w={SL_END - SL_X0}
            h={44}
            accent="emerald"
            align="left"
            title="Deployed every commit, red check or not"
            titleSize={16}
          />
        </g>

        {/* Lane 3: live diagrams */}
        <g className="cfa-sl-l2">
          <NodePanel x={24} y={SL_LANES[2]} w={170} h={SL_H} align="left" title="Live diagrams" sub={["since May, inferred"]} titleSize={17} subSize={12.5} />
          <FlowLine id="cfa-sl" d={`M${SL_X0},${SL_LANES[2] + 32} L200,${SL_LANES[2] + 32}`} accent="amber" dashed />
          <NodePanel
            x={SL_X0}
            y={SL_LANES[2] + 10}
            w={SL_FIX - SL_X0 - 6}
            h={44}
            accent="red"
            align="left"
            title="Red error boxes behind green deploys"
            titleSize={16}
          />
        </g>

        {/* Fixed segments */}
        <g className="cfa-sl-fix">
          <NodePanel x={SL_FIX} y={SL_LANES[0] + 10} w={SL_END - SL_FIX} h={44} accent="emerald" title="Green" titleSize={16} />
          <NodePanel x={SL_FIX} y={SL_LANES[2] + 10} w={SL_END - SL_FIX} h={44} accent="emerald" title="Fixed" titleSize={16} />
        </g>

        {/* Time cursor */}
        <g className="cfa-sl-cursor" style={{ opacity: 0 }}>
          <line x1={SL_X0} y1={88} x2={SL_X0} y2={330} className="stroke-primary" strokeWidth="2" />
        </g>

        {/* Nothing reached me */}
        <g className="cfa-sl-note">
          <NodePanel
            x={24}
            y={356}
            w={872}
            h={72}
            accent="amber"
            variant="dashed"
            align="left"
            title="No alert on any lane"
            sub={["found by checking CI while publishing another post, then by loading the live pages"]}
            titleSize={18}
            subSize={13}
          >
            <Chip x={880} y={381} label="Found by looking" accent="amber" filled fontSize={11} anchor="end" />
          </NodePanel>
        </g>
      </EditorialFrame>
    </DiagramLightbox>
  );
}
