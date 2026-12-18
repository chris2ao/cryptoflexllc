/**
 * Hermes Deployment Part 4 diagrams, models half: the Night Shift's day
 * as a 24-hour clock, Sgt's three model moves, and the OpenCode Go caps.
 * Editorial SVG, themed to site colors, animated with CSS keyframes (see
 * diagram-hermes-deployment-motion.tsx). Base styles are the finished
 * diagram; motion only runs when the reader allows it. Every diagram
 * renders with no props at all; `caption` is the only (string) prop.
 */

import { DiagramLightbox } from "./diagram-lightbox";
import {
  EditorialFrame,
  NodePanel,
  FlowLine,
  Chip,
  SectionLabel,
  StepBadge,
  DIAGRAM_ACCENTS,
  monoWidth,
  type DiagramAccent,
} from "./diagram-editorial";
import {
  MotionStyle,
  Pulse,
  lit,
  grow,
  travel,
  motionCss,
  type Anim,
} from "./diagram-hermes-deployment-motion";

interface DiagramProps {
  caption?: string;
}

/* ------------------------------------------------------------------ */
/* 1. The night shift's day: a 24-hour clock                           */
/* ------------------------------------------------------------------ */

const CX = 270;
const CY = 317;
const DAVE_R = 176;
const SGT_R = 140;
const BETTY_R = 104;

/** Point on a ring: hour 0 at the top, clockwise. */
function clockPt(r: number, hour: number): { x: number; y: number } {
  const a = (hour / 24) * 2 * Math.PI - Math.PI / 2;
  return { x: Number((CX + r * Math.cos(a)).toFixed(2)), y: Number((CY + r * Math.sin(a)).toFixed(2)) };
}

/** Arc along a ring between two hours (always the clockwise way round). */
function clockArc(r: number, h1: number, h2: number): string {
  const p1 = clockPt(r, h1);
  const p2 = clockPt(r, h2);
  const large = h2 - h1 > 12 ? 1 : 0;
  return `M${p1.x},${p1.y} A${r},${r} 0 ${large} 1 ${p2.x},${p2.y}`;
}

const DAVE_HOURS = [7, 9, 11, 13, 15, 17, 19, 21, 23] as const;
const SGT_HOURS = [8, 10, 12, 14, 16, 18, 20, 22] as const;
const BETTY_HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21] as const;
const HOUR_LABELS = [0, 3, 6, 9, 12, 15, 18, 21] as const;

const CLOCK_ANIMS: Anim[] = [
  {
    name: "hd4c-hand",
    frames:
      "@keyframes hd4c-hand { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }",
    extra: `transform-origin: ${CX}px ${CY}px;`,
  },
];
const CLOCK_CSS = motionCss(18, CLOCK_ANIMS);

/**
 * Every schedule on one 24-hour dial. Dave runs every two hours from 07
 * to 23, Sgt every two hours from 08 to 22 plus the 18:00 update and the
 * Friday 15:00 plan, and Betty's hourly heartbeat and 08:30 brief are
 * drawn dashed because they wait on Gmail. The hand sweeps one lap.
 */
export function HermesNightShiftClockDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "One dial, 24 hours, three rings. Dave's work loop runs every two hours from 07 to 23, Sgt's review pass every two hours from 08 to 22 with the 18:00 update and the Friday 15:00 plan, and Betty's heartbeat and 08:30 brief are drawn dashed because they arrive with Gmail."
      }
    >
      <EditorialFrame
        id="hd4-clock"
        w={880}
        h={620}
        eyebrow="The Night Shift's Day"
        chips={[
          { label: "3 agents", accent: "primary" },
          { label: "24 hours", accent: "cyan" },
        ]}
        footerRight="Hermes cron · every ring is a schedule"
      >
        <MotionStyle css={CLOCK_CSS} />

        {/* Dial: outer ring, hour ticks and labels */}
        <circle cx={CX} cy={CY} r={206} className="stroke-foreground/15" strokeWidth="1.25" fill="none" />
        {Array.from({ length: 24 }, (_, h) => {
          const a = clockPt(200, h);
          const b = clockPt(h % 3 === 0 ? 190 : 195, h);
          return (
            <line
              key={h}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              className="stroke-foreground/30"
              strokeWidth={h % 3 === 0 ? 2 : 1}
            />
          );
        })}
        {HOUR_LABELS.map((h) => {
          const p = clockPt(226, h);
          return (
            <text
              key={h}
              x={p.x}
              y={p.y + 4.5}
              textAnchor="middle"
              className="fill-muted-foreground font-mono"
              style={{ fontSize: 12.5 }}
            >
              {String(h).padStart(2, "0")}
            </text>
          );
        })}

        {/* Ring tracks */}
        <circle cx={CX} cy={CY} r={DAVE_R} className="stroke-foreground/10" strokeWidth="1.25" fill="none" />
        <circle cx={CX} cy={CY} r={SGT_R} className="stroke-foreground/10" strokeWidth="1.25" fill="none" />
        <circle
          cx={CX}
          cy={CY}
          r={BETTY_R}
          className="stroke-foreground/10"
          strokeWidth="1.25"
          strokeDasharray="4 4"
          fill="none"
        />

        {/* Active windows */}
        <path d={clockArc(DAVE_R, 7, 23)} className="stroke-cyan-500/20" strokeWidth="16" fill="none" />
        <path d={clockArc(SGT_R, 8, 22)} className="stroke-violet-500/20" strokeWidth="16" fill="none" />
        <path
          d={clockArc(BETTY_R, 8, 21)}
          className="stroke-foreground/[0.07]"
          strokeWidth="16"
          fill="none"
        />

        {/* Dave: nine runs */}
        {DAVE_HOURS.map((h) => {
          const p = clockPt(DAVE_R, h);
          return <circle key={h} cx={p.x} cy={p.y} r={6} className="fill-cyan-500" />;
        })}

        {/* Sgt: eight passes, the 18:00 update ring, the Friday 15:00 plan */}
        {SGT_HOURS.map((h) => {
          const p = clockPt(SGT_R, h);
          return <circle key={h} cx={p.x} cy={p.y} r={6} className="fill-violet-500" />;
        })}
        <circle
          cx={clockPt(SGT_R, 18).x}
          cy={clockPt(SGT_R, 18).y}
          r={11}
          className="stroke-amber-500"
          strokeWidth="2.25"
          fill="none"
        />
        <rect
          x={clockPt(SGT_R, 15).x - 7}
          y={clockPt(SGT_R, 15).y - 7}
          width={14}
          height={14}
          transform={`rotate(45 ${clockPt(SGT_R, 15).x} ${clockPt(SGT_R, 15).y})`}
          className="fill-amber-500"
        />

        {/* Betty: planned heartbeat and brief */}
        {BETTY_HOURS.map((h) => {
          const p = clockPt(BETTY_R, h);
          return <circle key={h} cx={p.x} cy={p.y} r={3.5} className="fill-foreground/45" />;
        })}
        <circle
          cx={clockPt(BETTY_R, 8.5).x}
          cy={clockPt(BETTY_R, 8.5).y}
          r={8}
          className="stroke-foreground/60"
          strokeWidth="1.75"
          strokeDasharray="3 2.5"
          fill="none"
        />

        {/* Hub and the sweeping hand */}
        <g className="hd4c-hand" style={{ transformOrigin: `${CX}px ${CY}px`, transform: "rotate(270deg)" }}>
          <line x1={CX} y1={CY} x2={CX} y2={CY - 200} className="stroke-primary" strokeWidth="2.5" />
          <circle cx={CX} cy={CY - 200} r={4.5} className="fill-primary" />
        </g>
        <circle cx={CX} cy={CY} r={46} className="fill-surface-2 stroke-border" strokeWidth="1.25" />
        <text
          x={CX}
          y={CY + 2}
          textAnchor="middle"
          className="fill-foreground font-heading font-bold"
          style={{ fontSize: 22 }}
        >
          24 h
        </text>
        <text
          x={CX}
          y={CY + 22}
          textAnchor="middle"
          className="fill-muted-foreground font-mono"
          style={{ fontSize: 12.5 }}
        >
          one lap
        </text>

        {/* Legend panels, one per ring */}
        <NodePanel
          x={548}
          y={84}
          w={312}
          h={120}
          accent="cyan"
          align="left"
          title="Dave"
          sub={["work loop every 2 h, 07 to 23", "0 7-23/2 * * *", "heretic-q5, local on the Studio"]}
          titleSize={17}
          subSize={12.5}
        >
          <Chip x={846} y={96} label="9 runs a day" accent="cyan" filled fontSize={10.5} anchor="end" />
        </NodePanel>
        <NodePanel
          x={548}
          y={228}
          w={312}
          h={156}
          accent="violet"
          align="left"
          title="Sgt Johnson"
          sub={[
            "review pass every 2 h, 08 to 22",
            "0 18 * * *  daily update (ring)",
            "0 15 * * 5  Friday plan (diamond)",
            "gpt-6-sol, Go kimi-k3.1-pro behind",
          ]}
          titleSize={17}
          subSize={12.5}
        >
          <Chip x={846} y={240} label="8 passes a day" accent="violet" filled fontSize={10.5} anchor="end" />
        </NodePanel>
        <NodePanel
          x={548}
          y={408}
          w={312}
          h={144}
          accent="muted"
          variant="dashed"
          align="left"
          title="Betty"
          sub={[
            "heartbeat hourly, 08 to 21",
            "morning brief 08:30 (hollow ring)",
            "planned, arrives with Gmail",
            "claude-sonnet-5-5, capped key",
          ]}
          titleSize={17}
          subSize={12.5}
        >
          <Chip x={846} y={420} label="planned" accent="muted" fontSize={10.5} anchor="end" />
        </NodePanel>
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Sgt's three model moves                                          */
/* ------------------------------------------------------------------ */

const JOURNEY_ANIMS: Anim[] = [
  lit("hd4j-s1", 4, 0.35),
  travel("hd4j-p1", 14, 60),
  lit("hd4j-r1", 20, 0.3),
  lit("hd4j-s2", 30, 0.35),
  travel("hd4j-p2", 44, 60),
  lit("hd4j-r2", 50, 0.3),
  lit("hd4j-s3", 62, 0.35),
];
const JOURNEY_CSS = motionCss(16, JOURNEY_ANIMS);

/**
 * Three stations in two days: OpenCode Go kimi-k3 (out of allowance), the
 * OpenAI API route (a decision record, never installed), and the ChatGPT
 * Plus sign-in with Go kimi-k3.1-pro behind it. The owner's own words
 * under each arrow are the reasons.
 */
export function HermesSgtModelJourneyDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Sgt Johnson's model, 17 to 18 December: Go kimi-k3 ran out of its five-hour allowance, the OpenAI API route was written down and never installed, and a ChatGPT Plus sign-in with a Go fallback is what runs now."
      }
    >
      <EditorialFrame
        id="hd4-journey"
        w={880}
        h={424}
        eyebrow="Sgt's Three Model Moves"
        chips={[
          { label: "2 days", accent: "primary" },
          { label: "1 never installed", accent: "amber" },
        ]}
        footerRight="2026-12-17 to 2026-12-18"
      >
        <MotionStyle css={JOURNEY_CSS} />

        {/* Stations */}
        <g className="hd4j-s1">
          <NodePanel
            x={20}
            y={80}
            w={240}
            h={136}
            accent="amber"
            title="OpenCode Go"
            sub={["kimi-k3", "plan of record to 12-18", "5-hour limit hit 06:00Z"]}
            titleSize={18}
            subSize={12.5}
          />
        </g>
        <g className="hd4j-s2">
          <NodePanel
            x={320}
            y={80}
            w={240}
            h={136}
            accent="muted"
            variant="dashed"
            title="OpenAI API key"
            sub={["gpt-6.2-sol", "decision record dce8896", "never installed"]}
            titleSize={18}
            subSize={12.5}
          />
        </g>
        <g className="hd4j-s3">
          <NodePanel
            x={620}
            y={80}
            w={240}
            h={136}
            accent="emerald"
            emphasis
            title="ChatGPT Plus"
            sub={["gpt-6-sol, sign-in, no key", "Go kimi-k3.1-pro behind", "commit 3e2a9dd"]}
            titleSize={18}
            subSize={12.5}
          />
        </g>

        {/* Arrows between stations */}
        <FlowLine id="hd4-journey" d="M260,148 L320,148" accent="amber" width={2} />
        <FlowLine id="hd4-journey" d="M560,148 L620,148" accent="emerald" width={2} />
        <StepBadge cx={290} cy={122} n={1} accent="amber" />
        <StepBadge cx={590} cy={122} n={2} accent="emerald" />
        <Pulse x={260} y={148} cls="hd4j-p1" accent="amber" />
        <Pulse x={560} y={148} cls="hd4j-p2" accent="emerald" />

        {/* Reasons, dropped from each arrow */}
        <FlowLine id="hd4-journey" d="M290,161 L290,250" accent="amber" dashed />
        <FlowLine id="hd4-journey" d="M590,161 L590,250" accent="emerald" dashed />
        <g className="hd4j-r1">
          <NodePanel
            x={145}
            y={252}
            w={290}
            h={124}
            accent="amber"
            align="left"
            title="Why: Go ran dry"
            sub={[
              "Hermes retried the 429 every",
              "600 s, so Sgt went quiet",
              "mid-review. 12-17 12:56Z:",
              "\"switch that to an OpenAI model\"",
            ]}
            titleSize={17}
            subSize={12.5}
          />
        </g>
        <g className="hd4j-r2">
          <NodePanel
            x={445}
            y={252}
            w={290}
            h={124}
            accent="emerald"
            align="left"
            title="Why: I already pay for Plus"
            sub={[
              "12-18 06:24Z: \"cant I just use",
              "the web auth to log in as me",
              "for codex access?\" No new bill,",
              "no new key to store and watch.",
            ]}
            titleSize={17}
            subSize={12.5}
          />
        </g>
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 3. OpenCode Go caps                                                 */
/* ------------------------------------------------------------------ */

interface CapRow {
  model: string;
  price: string;
  cap: number;
  multiple: string;
  accent: DiagramAccent;
  note: string;
}

const CAP_ROWS: readonly CapRow[] = [
  { model: "kimi-k3", price: "$3 in / $15 out", cap: 15, multiple: "1x", accent: "amber", note: "ran out first" },
  { model: "kimi-k3.1-pro", price: "$2 in / $10 out", cap: 60, multiple: "~6x", accent: "emerald", note: "the fallback" },
  { model: "glm-5.3", price: "$1.40 in / $4.40 out", cap: 200, multiple: "~30x", accent: "muted", note: "not in use" },
];

const CAP_BAR_X = 262;
const CAP_BAR_MAX = 340;
const CAP_ROW_Y = (i: number) => 178 + i * 84;

const CAP_ANIMS: Anim[] = CAP_ROWS.map((_, i) => grow(`hd4g-b${i}`, 6 + i * 12));
const CAP_CSS = motionCss(14, CAP_ANIMS);

/**
 * One shared Go allowance, but each model has its own monthly cap in
 * dollars of list-price use. The bars are dollars; the multiples on the
 * right are computed from the table (cap and price), not measured.
 */
export function HermesGoCapsDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "OpenCode Go shares one allowance across its models, but each model has its own monthly dollar cap. From the caps and prices, kimi-k3.1-pro gets about 6 times the tokens of kimi-k3 and glm-5.3 about 30 times (computed, not measured)."
      }
    >
      <EditorialFrame
        id="hd4-caps"
        w={880}
        h={470}
        eyebrow="OpenCode Go: One Allowance, Three Caps"
        chips={[
          { label: "$10 / month", accent: "primary" },
          { label: "caps verified 12-18", accent: "emerald" },
        ]}
        footerRight="Monthly cap in list-price dollars"
      >
        <MotionStyle css={CAP_CSS} />

        {/* Shared allowance band */}
        <NodePanel
          x={20}
          y={66}
          w={840}
          h={62}
          accent="primary"
          emphasis
          align="left"
          title="One shared allowance for every paid Go model"
          titleSize={17}
          sub={["5-hour limit is 20% of the monthly allowance, weekly limit is 50%"]}
          subSize={12.5}
        />

        {/* Column headers */}
        <SectionLabel x={20} y={160} label="Model" accent="muted" fontSize={12} />
        <SectionLabel x={CAP_BAR_X} y={160} label="Monthly cap, dollars" accent="muted" fontSize={12} />
        <text
          x={860}
          y={160}
          textAnchor="end"
          className="fill-muted-foreground font-mono uppercase"
          style={{ fontSize: 11, letterSpacing: "0.1em" }}
        >
          tokens, computed
        </text>

        {CAP_ROWS.map((row, i) => {
          const y = CAP_ROW_Y(i);
          const a = DIAGRAM_ACCENTS[row.accent];
          const barW = Math.max((row.cap / 200) * CAP_BAR_MAX, 6);
          const valueLabel = `$${row.cap}`;
          return (
            <g key={row.model}>
              <rect
                x={20}
                y={y}
                width={840}
                height={68}
                rx={10}
                className="fill-surface-2/80 stroke-foreground/15"
                strokeWidth="1.25"
              />
              <rect x={20} y={y} width={840} height={68} rx={10} className={a.tintFill} />
              <text
                x={36}
                y={y + 29}
                className={`${row.accent === "muted" ? "fill-foreground" : a.text} font-heading font-semibold`}
                style={{ fontSize: 17 }}
              >
                {row.model}
              </text>
              <text
                x={36}
                y={y + 51}
                className="fill-muted-foreground font-mono"
                style={{ fontSize: 12.5 }}
              >
                {row.price}
              </text>
              <rect
                x={CAP_BAR_X}
                y={y + 17}
                width={barW}
                height={34}
                rx={5}
                className={`${a.fill} hd4g-b${i}`}
                opacity={0.85}
              />
              <text
                x={CAP_BAR_X + barW + 12}
                y={y + 40}
                className="fill-foreground font-heading font-bold"
                style={{ fontSize: 18 }}
              >
                {valueLabel}
              </text>
              <text
                x={CAP_BAR_X + barW + 12 + monoWidth(valueLabel, 18) + 8}
                y={y + 40}
                className="fill-muted-foreground font-mono"
                style={{ fontSize: 12.5 }}
              >
                {row.note}
              </text>
              <Chip
                x={846}
                y={y + 23}
                label={row.multiple}
                accent={row.accent}
                filled={row.accent !== "muted"}
                fontSize={12}
                anchor="end"
              />
            </g>
          );
        })}
      </EditorialFrame>
    </DiagramLightbox>
  );
}
