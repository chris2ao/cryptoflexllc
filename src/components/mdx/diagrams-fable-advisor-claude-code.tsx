/**
 * "Fable as my Claude Code advisor" blog post diagrams: the consult loop
 * and the three moments it fires (both animated), plus the enable path
 * (static). Editorial SVG, themed to site colors, animated with CSS
 * keyframes (see diagrams-mac-studio-motion.tsx). Base styles are the
 * finished, fully lit diagram; animation only attaches when the reader
 * has not asked for reduced motion.
 */

import { DiagramLightbox } from "./diagram-lightbox";
import {
  EditorialFrame,
  NodePanel,
  FlowLine,
  Chip,
  SectionLabel,
  StepBadge,
  elbowPath,
} from "./diagram-editorial";
import { MOTION_OK, MotionStyle, litFrames } from "./diagrams-mac-studio-motion";

interface DiagramProps {
  caption?: string;
}

/** A pulse that appears at `at`, slides (dx, 0) over `span` percent, then vanishes. */
function slideFrames(name: string, at: number, dx: number, span: number): string {
  return `@keyframes ${name} { 0%,${at}% { transform: translate(0px,0px); opacity: 0; } ${at + 0.6}% { transform: translate(0px,0px); opacity: 1; } ${at + span}% { transform: translate(${dx}px,0px); opacity: 1; } ${at + span + 0.6}%,100% { transform: translate(${dx}px,0px); opacity: 0; } }`;
}

/* ------------------------------------------------------------------ */
/* 1. The consult loop (animated)                                      */
/* ------------------------------------------------------------------ */

const LOOP_CYCLE = 12;
const LOOP_OUT_DX = 216;

const LOOP_CSS = [
  litFrames("fadv-l-routine", 2, 0.3),
  litFrames("fadv-l-decide", 14, 0.3),
  litFrames("fadv-l-advisor", 33, 0.3),
  litFrames("fadv-l-guide", 53, 0.3),
  slideFrames("fadv-l-out", 24, LOOP_OUT_DX, 9),
  slideFrames("fadv-l-back", 44, -LOOP_OUT_DX, 9),
  `.fadv-l-dot { opacity: 0; }`,
  `${MOTION_OK} {`,
  `.fadv-l-routine { animation: fadv-l-routine ${LOOP_CYCLE}s ease-in-out infinite; }`,
  `.fadv-l-decide { animation: fadv-l-decide ${LOOP_CYCLE}s ease-in-out infinite; }`,
  `.fadv-l-advisor { animation: fadv-l-advisor ${LOOP_CYCLE}s ease-in-out infinite; }`,
  `.fadv-l-guide { animation: fadv-l-guide ${LOOP_CYCLE}s ease-in-out infinite; }`,
  `.fadv-l-out { animation: fadv-l-out ${LOOP_CYCLE}s linear infinite; }`,
  `.fadv-l-back { animation: fadv-l-back ${LOOP_CYCLE}s linear infinite; }`,
  `}`,
].join("\n");

/**
 * The main model (Opus 5.5) works through routine turns. At a decision
 * point the full transcript travels to the Fable advisor, guidance
 * travels back, and the main model applies it and continues.
 */
export function AdvisorConsultLoopDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The consult loop. The main model (Opus 5.5 in my setup) handles routine turns. At a decision point the full transcript, every tool call and result included, goes to the Fable advisor. Guidance comes back, and the main model applies it before continuing."
      }
    >
      <EditorialFrame
        id="fadv-loop"
        w={880}
        h={400}
        eyebrow="The Consult Loop"
        chips={[
          { label: "Opus 5.5 main", accent: "primary" },
          { label: "Fable advisor", accent: "violet" },
        ]}
        footerRight="Main model + advisor"
      >
        <MotionStyle css={LOOP_CSS} />

        {/* Main model column */}
        <SectionLabel x={24} y={84} label="Main model" accent="primary" />
        <g className="fadv-l-routine">
          <NodePanel
            x={24}
            y={100}
            w={300}
            h={60}
            accent="muted"
            align="left"
            title="Routine turns"
            sub={["reads, edits, runs tests"]}
            titleSize={17}
            subSize={12.5}
          />
        </g>
        <FlowLine id="fadv-loop" d="M174,160 L174,189" accent="muted" />
        <g className="fadv-l-decide">
          <NodePanel
            x={24}
            y={190}
            w={300}
            h={70}
            accent="amber"
            emphasis
            align="left"
            title="Decision point"
            sub={["plan? stuck? done?"]}
            titleSize={17}
            subSize={12.5}
          />
        </g>
        <FlowLine id="fadv-loop" d="M174,260 L174,289" accent="amber" />
        <g className="fadv-l-guide">
          <NodePanel
            x={24}
            y={290}
            w={300}
            h={60}
            accent="emerald"
            align="left"
            title="Applies guidance"
            sub={["adapts if its evidence differs"]}
            titleSize={17}
            subSize={12.5}
          />
        </g>

        {/* Lanes */}
        <FlowLine id="fadv-loop" d="M326,225 L554,225" accent="cyan" width={2} />
        <text
          x={440}
          y={209}
          textAnchor="middle"
          className="fill-cyan-600 font-mono font-bold"
          style={{ fontSize: 13.5 }}
        >
          full transcript
        </text>
        <text
          x={440}
          y={246}
          textAnchor="middle"
          className="fill-muted-foreground font-mono"
          style={{ fontSize: 12.5 }}
        >
          every tool call + result
        </text>

        <FlowLine id="fadv-loop" d="M554,320 L326,320" accent="emerald" width={2} />
        <text
          x={440}
          y={304}
          textAnchor="middle"
          className="fill-success font-mono font-bold"
          style={{ fontSize: 13.5 }}
        >
          guidance
        </text>
        <text
          x={440}
          y={341}
          textAnchor="middle"
          className="fill-muted-foreground font-mono"
          style={{ fontSize: 12.5 }}
        >
          applied, then continues
        </text>

        {/* Pulses */}
        <g transform="translate(332 225)">
          <g className="fadv-l-dot fadv-l-out">
            <circle cx={0} cy={0} r={9} className="fill-cyan-500/25" />
            <circle cx={0} cy={0} r={4.5} className="fill-cyan-500" />
          </g>
        </g>
        <g transform="translate(548 320)">
          <g className="fadv-l-dot fadv-l-back">
            <circle cx={0} cy={0} r={9} className="fill-emerald-500/25" />
            <circle cx={0} cy={0} r={4.5} className="fill-emerald-500" />
          </g>
        </g>

        {/* Advisor column */}
        <SectionLabel x={556} y={84} label="Advisor" accent="violet" />
        <Chip x={556} y={104} label="you pick the model" accent="violet" filled fontSize={11.5} />
        <g className="fadv-l-advisor">
          <NodePanel
            x={556}
            y={150}
            w={300}
            h={200}
            accent="violet"
            emphasis
            terminal
            title="Fable"
            sub={["reads the whole conversation", "returns guidance", "runs server-side"]}
            titleSize={22}
            subSize={14}
          />
        </g>
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 2. When it fires (animated)                                         */
/* ------------------------------------------------------------------ */

const WHEN_CYCLE = 12;
const WHEN_X0 = 40;
const WHEN_X1 = 840;
const WHEN_Y = 142;

const WHEN_POINTS = [
  { cx: 160, title: "Before committing", sub: ["Is this the right plan?"] },
  { cx: 440, title: "Error keeps recurring", sub: ["Get a fresh view"] },
  { cx: 720, title: "Before declaring done", sub: ["An independent check"] },
] as const;

const WHEN_CSS = [
  ...WHEN_POINTS.map((_, i) => litFrames(`fadv-w-p${i}`, 12 + i * 31, 0.3)),
  `@keyframes fadv-w-dot { 0% { transform: translateX(0px); opacity: 1; } 90% { transform: translateX(${WHEN_X1 - WHEN_X0}px); opacity: 1; } 93%,100% { transform: translateX(${WHEN_X1 - WHEN_X0}px); opacity: 0; } }`,
  `.fadv-w-dot { opacity: 0; }`,
  `${MOTION_OK} {`,
  ...WHEN_POINTS.map(
    (_, i) => `.fadv-w-p${i} { animation: fadv-w-p${i} ${WHEN_CYCLE}s ease-in-out infinite; }`
  ),
  `.fadv-w-dot { animation: fadv-w-dot ${WHEN_CYCLE}s linear infinite; }`,
  `}`,
].join("\n");

/**
 * A long task as a horizontal timeline. A marker travels left to right,
 * and the three moments Claude tends to consult the advisor light up as
 * it passes. Timing is model-driven, not rule-based.
 */
export function AdvisorTriggerTimelineDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "A long task, left to right. Claude tends to consult the advisor at three moments: before committing to an approach, when an error keeps recurring, and before declaring the task done. The timing is model-driven, so the diagram shows the usual pattern, not a rule."
      }
    >
      <EditorialFrame
        id="fadv-when"
        w={880}
        h={380}
        eyebrow="When the Advisor Fires"
        chips={[
          { label: "3 usual moments", accent: "amber" },
          { label: "model-driven", accent: "primary" },
        ]}
        footerRight="One long task"
      >
        <MotionStyle css={WHEN_CSS} />

        {/* Timeline spine */}
        <text
          x={WHEN_X0}
          y={WHEN_Y - 38}
          className="fill-foreground font-heading font-bold uppercase"
          style={{ fontSize: 12, letterSpacing: "0.14em" }}
        >
          Task starts
        </text>
        <text
          x={WHEN_X1}
          y={WHEN_Y - 38}
          textAnchor="end"
          className="fill-foreground font-heading font-bold uppercase"
          style={{ fontSize: 12, letterSpacing: "0.14em" }}
        >
          Task done
        </text>
        <FlowLine
          id="fadv-when"
          d={`M${WHEN_X0},${WHEN_Y} L${WHEN_X1},${WHEN_Y}`}
          accent="muted"
          width={2}
        />
        {[
          [250, 300, 350, 390],
          [530, 580, 630, 670],
        ].map((ticks, g) =>
          ticks.map((tx) => (
            <circle key={`${g}-${tx}`} cx={tx} cy={WHEN_Y} r={3.5} className="fill-foreground/35" />
          ))
        )}
        {[80, 130].map((tx) => (
          <circle key={tx} cx={tx} cy={WHEN_Y} r={3.5} className="fill-foreground/35" />
        ))}
        <text
          x={300}
          y={WHEN_Y - 16}
          textAnchor="middle"
          className="fill-muted-foreground font-mono"
          style={{ fontSize: 12.5 }}
        >
          routine turns
        </text>
        <text
          x={580}
          y={WHEN_Y - 16}
          textAnchor="middle"
          className="fill-muted-foreground font-mono"
          style={{ fontSize: 12.5 }}
        >
          routine turns
        </text>
        <text
          x={780}
          y={WHEN_Y - 16}
          textAnchor="middle"
          className="fill-muted-foreground font-mono"
          style={{ fontSize: 12.5 }}
        >
          wrap-up
        </text>

        {/* Checkpoints */}
        {WHEN_POINTS.map((p, i) => (
          <g key={p.title} className={`fadv-w-p${i}`}>
            <FlowLine
              id="fadv-when"
              d={`M${p.cx},${WHEN_Y + 14} L${p.cx},203`}
              accent="amber"
              width={2}
            />
            <StepBadge cx={p.cx} cy={WHEN_Y} n={i + 1} accent="amber" />
            <NodePanel
              x={p.cx - 125}
              y={204}
              w={250}
              h={100}
              accent="amber"
              emphasis
              title={p.title}
              sub={[...p.sub]}
              titleSize={17}
              subSize={12.5}
            />
          </g>
        ))}

        {/* Traveling marker */}
        <g transform={`translate(${WHEN_X0} ${WHEN_Y})`}>
          <g className="fadv-w-dot">
            <circle cx={0} cy={0} r={11} className="fill-primary/20" />
            <circle cx={0} cy={0} r={5} className="fill-primary" />
          </g>
        </g>

        <text
          x={440}
          y={334}
          textAnchor="middle"
          className="fill-muted-foreground font-mono"
          style={{ fontSize: 12.5 }}
        >
          Claude picks the timing. No setting caps or forces a call.
        </text>
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 3. The enable path (static)                                         */
/* ------------------------------------------------------------------ */

/**
 * Consent first, then pick Fable as the advisor, then the session
 * notification confirms it. A red branch shows what happens if consent
 * is skipped; a ghost panel shows how to turn it off.
 */
export function AdvisorEnablePathDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The enable path for a Fable advisor: accept usage-credits consent with /model fable, pick the advisor with /advisor fable, then look for the Advisor Tool notification when a session starts. Skipping the consent step sends you back to /model fable."
      }
    >
      <EditorialFrame
        id="fadv-on"
        w={880}
        h={380}
        eyebrow="Turning On a Fable Advisor"
        chips={[
          { label: "2 commands", accent: "cyan" },
          { label: "one-time consent", accent: "amber" },
        ]}
        footerRight="Enable path"
      >
        <StepBadge cx={40} cy={82} n={1} accent="amber" />
        <StepBadge cx={315} cy={82} n={2} accent="cyan" />
        <StepBadge cx={590} cy={82} n={3} accent="emerald" />

        <NodePanel
          x={40}
          y={100}
          w={250}
          h={96}
          accent="amber"
          emphasis
          title="/model fable"
          sub={["continue on Fable", "records credit consent"]}
          titleSize={18}
          subSize={12.5}
        />
        <FlowLine id="fadv-on" d="M290,148 L313,148" accent="amber" width={2} />
        <NodePanel
          x={315}
          y={100}
          w={250}
          h={96}
          accent="cyan"
          emphasis
          title="/advisor fable"
          sub={["Advisor set to Fable", "saved to advisorModel"]}
          titleSize={18}
          subSize={12.5}
        />
        <FlowLine id="fadv-on" d="M565,148 L588,148" accent="cyan" width={2} />
        <NodePanel
          x={590}
          y={100}
          w={250}
          h={96}
          accent="emerald"
          variant="dashed"
          title="Notification"
          sub={["Advisor Tool (experimental)", "is on and may use more tokens"]}
          titleSize={18}
          subSize={12}
        />

        {/* Consent skipped branch */}
        <FlowLine
          id="fadv-on"
          d="M440,196 L440,251"
          accent="red"
          dashed
          width={1.75}
        />
        <NodePanel
          x={315}
          y={252}
          w={250}
          h={84}
          accent="red"
          variant="dashed"
          title="Consent missing?"
          sub={["Fable will not save", "picker says /model fable"]}
          titleSize={17}
          subSize={12.5}
        />
        <FlowLine
          id="fadv-on"
          d={elbowPath(315, 294, 165, 196, "h", 12)}
          accent="red"
          dashed
          width={1.75}
        />

        {/* Off switch */}
        <NodePanel
          x={590}
          y={252}
          w={250}
          h={84}
          accent="muted"
          variant="dashed"
          title="Turn it off"
          sub={["/advisor off", "or No advisor in the picker"]}
          titleSize={17}
          subSize={12.5}
        />
      </EditorialFrame>
    </DiagramLightbox>
  );
}
