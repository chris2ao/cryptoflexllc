/**
 * "Auto mode for a local AI harness" mini post diagrams: why the built-in
 * auto mode can only ask, how the guard decides, and what each of the three
 * modes lets through.
 */

import { DiagramLightbox } from "./diagram-lightbox";
import { EditorialFrame, FlowLine, NodePanel, SectionLabel } from "./diagram-editorial";
import { MotionStyle, litFrames } from "./diagram-mac-studio-motion";
import { Pulse, motionCss, routeFrames, type DiagramProps } from "./diagram-local-ai-kit";

/* ------------------------------------------------------------------ */
/* 1. Why it asks                                                      */
/* ------------------------------------------------------------------ */

const WHY_CSS = motionCss(
  14,
  ["lam-w-a1", "lam-w-a2", "lam-w-rev", "lam-w-run", "lam-w-b1", "lam-w-b2", "lam-w-ghost", "lam-w-ask"],
  [
    routeFrames("lam-w-a1", 3, 7, [[94, 0]]),
    litFrames("lam-w-rev", 11, 0.3),
    routeFrames("lam-w-a2", 22, 7, [[94, 0]]),
    litFrames("lam-w-run", 30, 0.3),
    routeFrames("lam-w-b1", 46, 7, [[94, 0]]),
    litFrames("lam-w-ghost", 54, 0.3),
    routeFrames("lam-w-b2", 64, 7, [[94, 0]]),
    litFrames("lam-w-ask", 72, 0.3),
  ]
);

export function LocalAutoModeWhyItAsksDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Auto mode is two models, and the second one reviews the first. With a local model server there is no second one to ask, so the question comes to you."
      }
    >
      <EditorialFrame
        id="lam-why"
        w={880}
        h={408}
        eyebrow="Why Auto Mode Kept Asking"
        chips={[
          { label: "local", accent: "amber" },
          { label: "cloud", accent: "cyan" },
        ]}
        footerRight="Two models, or one"
      >
        <MotionStyle css={WHY_CSS} />
        <SectionLabel x={24} y={82} label="Cloud session" accent="cyan" fontSize={13} />
        <NodePanel x={24} y={96} w={212} h={96} accent="cyan" title="Claude" sub={["wants to run", "a command"]} titleSize={19} subSize={13} />
        <FlowLine id="lam-why" d="M236,144 L332,144" accent="cyan" width={2} />
        <g className="lam-w-rev">
          <NodePanel x={334} y={96} w={212} h={96} accent="violet" emphasis title="Reviewer model" sub={["does this fit what", "was asked for?"]} titleSize={19} subSize={13} />
        </g>
        <FlowLine id="lam-why" d="M546,144 L642,144" accent="emerald" width={2} />
        <g className="lam-w-run">
          <NodePanel x={644} y={96} w={212} h={96} accent="emerald" title="It runs" sub={["no click", "from you"]} titleSize={19} subSize={13} />
        </g>

        <SectionLabel x={24} y={244} label="Local session" accent="amber" fontSize={13} />
        <NodePanel x={24} y={258} w={212} h={96} accent="amber" title="Local model" sub={["wants to run", "a command"]} titleSize={19} subSize={13} />
        <FlowLine id="lam-why" d="M236,306 L332,306" accent="amber" width={2} />
        <g className="lam-w-ghost">
          <NodePanel x={334} y={258} w={212} h={96} accent="red" variant="dashed" title="No reviewer" sub={["the check can't", "run here"]} titleSize={19} subSize={13} />
        </g>
        <FlowLine id="lam-why" d="M546,306 L642,306" accent="red" width={2} />
        <g className="lam-w-ask">
          <NodePanel x={644} y={258} w={212} h={96} accent="red" emphasis title="Allow?" sub={["you click, again", "and again"]} titleSize={22} subSize={13} />
        </g>

        <Pulse x={236} y={144} name="lam-w-a1" accent="cyan" />
        <Pulse x={546} y={144} name="lam-w-a2" accent="emerald" />
        <Pulse x={236} y={306} name="lam-w-b1" accent="amber" />
        <Pulse x={546} y={306} name="lam-w-b2" accent="red" />
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 2. How the guard decides                                            */
/* ------------------------------------------------------------------ */

const CASES = [
  { command: "npm test", answer: "OK", does: "runs by itself", accent: "emerald" },
  { command: "git push", answer: "Danger", does: "asks: it leaves the PC", accent: "amber" },
  { command: "rm -rf $DIR", answer: "Unknown", does: "asks: which folder?", accent: "violet" },
  { command: "format d:", answer: "Always", does: "asks in every mode", accent: "red" },
] as const;

const CASE_TOP = 96;
const CASE_STEP = 76;
const caseAt = (i: number) => 3 + i * 23;

const GUARD_CSS = motionCss(
  16,
  CASES.flatMap((_, i) => [`lam-g-in${i}`, `lam-g-out${i}`, `lam-g-cmd${i}`, `lam-g-ans${i}`]),
  CASES.flatMap((_, i) => [
    litFrames(`lam-g-cmd${i}`, caseAt(i), 0.3),
    routeFrames(`lam-g-in${i}`, caseAt(i) + 3, 4, [[66, 0]]),
    routeFrames(`lam-g-out${i}`, caseAt(i) + 11, 4, [[66, 0]]),
    litFrames(`lam-g-ans${i}`, caseAt(i) + 16, 0.35),
  ])
);

const GUARD_QUESTIONS = ["What would run?", "In which folder?", "Can I undo it?", "Does it leave the PC?", "Can I even tell?"];

export function LocalAutoModeGuardDecisionDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Four example commands and their answers, with the questions behind them in plain words. The guard is ordinary code reading text, so it answers in milliseconds and nothing leaves the PC."
      }
    >
      <EditorialFrame
        id="lam-grd"
        w={880}
        h={446}
        eyebrow="How the Guard Decides"
        chips={[
          { label: "under 40 ms", accent: "emerald" },
          { label: "no model", accent: "primary" },
        ]}
        footerRight="After the rules, before the question"
      >
        <MotionStyle css={GUARD_CSS} />
        <SectionLabel x={24} y={82} label="Command" accent="muted" fontSize={13} />
        <SectionLabel x={330} y={82} label="Guard" accent="primary" fontSize={13} />
        <SectionLabel x={620} y={82} label="Answer" accent="muted" fontSize={13} />

        <NodePanel x={330} y={CASE_TOP} w={220} h={292} accent="primary" emphasis title="" titleSize={1} />
        {GUARD_QUESTIONS.map((question, i) => (
          <g key={question}>
            <rect x={350} y={CASE_TOP + 24 + i * 51} width={180} height={40} rx={7} className="fill-primary/10 stroke-primary/40" strokeWidth={1} />
            <text x={440} y={CASE_TOP + 49 + i * 51} textAnchor="middle" className="fill-foreground font-heading font-semibold" style={{ fontSize: 15.5 }}>
              {question}
            </text>
          </g>
        ))}

        {CASES.map((item, i) => {
          const y = CASE_TOP + i * CASE_STEP;
          const mid = y + 32;
          return (
            <g key={item.command}>
              <g className={`lam-g-cmd${i}`}>
                <rect x={24} y={y} width={236} height={64} rx={9} className="fill-surface-2/80 stroke-foreground/30" strokeWidth={1.25} />
                <text x={42} y={mid + 6} className="font-mono font-bold" style={{ fontSize: 17 }}>
                  <tspan className="fill-primary">$ </tspan>
                  <tspan className="fill-foreground">{item.command}</tspan>
                </text>
              </g>
              <FlowLine id="lam-grd" d={`M260,${mid} L328,${mid}`} accent="muted" width={2} />
              <FlowLine id="lam-grd" d={`M550,${mid} L618,${mid}`} accent={item.accent} width={2} />
              <g className={`lam-g-ans${i}`}>
                <NodePanel x={620} y={y} w={236} h={64} accent={item.accent} emphasis={item.answer === "Always"} align="left" title={item.answer} sub={[item.does]} titleSize={18} subSize={13} />
              </g>
              <Pulse x={260} y={mid} name={`lam-g-in${i}`} accent={item.accent} />
              <Pulse x={550} y={mid} name={`lam-g-out${i}`} accent={item.accent} />
            </g>
          );
        })}
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Three modes                                                      */
/* ------------------------------------------------------------------ */

const MODES = [
  { title: "Ask me", sub: "code I don't trust", accent: "cyan" },
  { title: "Auto + guard", sub: "the default", accent: "emerald" },
  { title: "Allow everything", sub: "one start only", accent: "red" },
] as const;

const ACTIONS = [
  { label: ["Edit, test,", "commit"], cells: ["asks", "runs", "runs"] },
  { label: ["Push, install,", "delete a folder"], cells: ["asks", "asks", "runs"] },
  { label: ["Wipe a drive,", "change the guard"], cells: ["asks", "asks", "asks"] },
  { label: ["Anything on my", "blocked list"], cells: ["blocked", "blocked", "blocked"] },
] as const;

const CELL_ACCENT = { asks: "amber", runs: "emerald", blocked: "red" } as const;

const MODES_CSS = motionCss(
  14,
  ACTIONS.map((_, i) => `lam-m-${i}`),
  ACTIONS.map((_, i) => litFrames(`lam-m-${i}`, 5 + i * 18, 0.35))
);

export function LocalAutoModeThreeChoicesDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "What runs, what asks and what never happens in each mode. The last two rows look the same everywhere on purpose."
      }
    >
      <EditorialFrame
        id="lam-mod"
        w={880}
        h={446}
        eyebrow="Three Modes, Picked at the Start"
        chips={[
          { label: "blocked", accent: "red" },
          { label: "asks", accent: "amber" },
          { label: "runs", accent: "emerald" },
        ]}
        footerRight="Chosen per project, per start"
      >
        <MotionStyle css={MODES_CSS} />
        {MODES.map((mode, i) => (
          <NodePanel key={mode.title} x={212 + i * 218} y={62} w={208} h={64} accent={mode.accent} emphasis={i === 1} title={mode.title} sub={[mode.sub]} titleSize={18} subSize={12.5} />
        ))}
        {ACTIONS.map((action, row) => {
          const y = 138 + row * 64;
          return (
            <g key={action.label[0]} className={`lam-m-${row}`}>
              <text x={24} y={y + 24} className="fill-foreground font-heading font-semibold" style={{ fontSize: 16 }}>
                {action.label[0]}
              </text>
              <text x={24} y={y + 43} className="fill-foreground font-heading font-semibold" style={{ fontSize: 16 }}>
                {action.label[1]}
              </text>
              {action.cells.map((cell, column) => (
                <NodePanel key={MODES[column].title} x={212 + column * 218} y={y} w={208} h={54} accent={CELL_ACCENT[cell]} title={cell} titleSize={18} />
              ))}
            </g>
          );
        })}
      </EditorialFrame>
    </DiagramLightbox>
  );
}
