import { DiagramLightbox } from "./diagram-lightbox";
import {
  EditorialFrame,
  NodePanel,
  FlowLine,
  StepBadge,
  DIAGRAM_ACCENTS,
  type DiagramAccent,
} from "./diagram-editorial";
import {
  MotionStyle,
  Pulse,
  lit,
  travel,
  flash,
  motionCss,
  type Anim,
} from "./diagram-hermes-deployment-motion";

interface DiagramProps {
  caption?: string;
}

/* ------------------------------------------------------------------ */
/* 1. Six steps                                                       */
/* ------------------------------------------------------------------ */

const STEPS: {
  name: string;
  date: string;
  can: [string, string];
  lock: [string, string];
  accent: DiagramAccent;
  y: number;
}[] = [
  { name: "See", date: "Dec 19", can: ["show what each", "agent is doing"], lock: ["agents can't reach the page", "or its store"], accent: "cyan", y: 508 },
  { name: "Understand", date: "Dec 20", can: ["trends, findings", "and the record"], lock: ["agent text is only", "ever text"], accent: "cyan", y: 428 },
  { name: "Watch", date: "Dec 23", can: ["watch them work", "in pixel rooms"], lock: ["from a branch command, only", "the ticket key leaves"], accent: "cyan", y: 348 },
  { name: "Approve", date: "Dec 22", can: ["say yes or no", "to an action"], lock: ["root checks again", "what was shown"], accent: "amber", y: 226 },
  { name: "Switch", date: "Dec 23", can: ["change the model", "an agent runs"], lock: ["only listed models; the old", "one comes back on failure"], accent: "amber", y: 146 },
  { name: "Talk", date: "Dec 27", can: ["chat with all", "four agents"], lock: ["nothing typed there", "approves anything"], accent: "amber", y: 66 },
];

const stepX = (i: number) => 20 + i * 24;
const STEP_AT = [6, 19, 32, 48, 61, 74];

function shackle(name: string, at: number): Anim {
  return {
    name,
    frames: `@keyframes ${name} { 0%,${at - 4}% { transform: translateY(-6px); } ${at}%,95% { transform: translateY(0px); } 100% { transform: translateY(-6px); } }`,
  };
}

const STEPS_CSS = motionCss(14, [
  ...STEPS.map((_, i) => lit(`nsd6-s${i}`, STEP_AT[i], 0.35)),
  ...STEPS.map((_, i) => shackle(`nsd6-k${i}`, STEP_AT[i] - 2)),
  ...STEPS.slice(1).map((s, i) => travel(`nsd6-t${i}`, STEP_AT[i] + 6, 24, s.y - STEPS[i].y)),
]);

export function DashboardSixStepsDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Six steps, ordered by how much the page may do, not by date. Each has a lock to put in place before you take it. Steps 1 to 3 change nothing on the machine. From step 4 the page can act."
      }
    >
      <EditorialFrame
        id="nsd-steps"
        w={880}
        h={630}
        eyebrow="Lock It, Then Climb"
        chips={[{ label: "Padlock first", accent: "emerald" }]}
        footerRight="Stop on any step"
      >
        <MotionStyle css={STEPS_CSS} />

        {STEPS.map((s, i) => {
          const x = stepX(i);
          const a = DIAGRAM_ACCENTS[s.accent];
          return (
            <g key={s.name} className={`nsd6-s${i}`}>
              <rect x={x} y={s.y} width={720} height={70} rx={9} className="fill-surface-2/80" />
              <rect x={x} y={s.y} width={720} height={70} rx={9} strokeWidth="1.75" className={`${a.tintFill} ${a.stroke}`} />
              <StepBadge cx={x + 26} cy={s.y + 35} n={i + 1} accent={s.accent} />
              <text x={x + 50} y={s.y + 33} className="fill-foreground font-heading font-semibold" style={{ fontSize: 19 }}>
                {s.name}
              </text>
              <text x={x + 50} y={s.y + 53} className="fill-muted-foreground font-mono" style={{ fontSize: 13 }}>
                {s.date}
              </text>
              {s.can.map((line, j) => (
                <text key={line} x={x + 184} y={s.y + 31 + j * 19} className="fill-foreground font-mono" style={{ fontSize: 14 }}>
                  {line}
                </text>
              ))}
              <rect x={x + 376} y={s.y + 8} width={336} height={54} rx={7} className="fill-surface-1 stroke-emerald-500/50" />
              <path
                d={`M${x + 394},${s.y + 34} v-7 a7,7 0 0 1 14,0 v7`}
                className={`nsd6-k${i} stroke-emerald-500`}
                strokeWidth="2.5"
                fill="none"
              />
              <rect x={x + 390} y={s.y + 33} width={22} height={17} rx={3} className="fill-emerald-500" />
              {s.lock.map((line, j) => (
                <text key={line} x={x + 426} y={s.y + 31 + j * 19} className="fill-success font-mono font-semibold" style={{ fontSize: 14 }}>
                  {line}
                </text>
              ))}
            </g>
          );
        })}

        <path d="M20,322 L860,322" className="stroke-amber-500" strokeWidth="2.5" strokeDasharray="9 6" fill="none" />
        <text x={20} y={313} className="fill-warning font-mono font-semibold" style={{ fontSize: 14 }}>
          ABOVE: THE PAGE CAN ACT
        </text>
        <text x={860} y={340} textAnchor="end" className="fill-primary font-mono font-semibold" style={{ fontSize: 14 }}>
          BELOW: THE PAGE ONLY LOOKS
        </text>

        {STEPS.slice(1).map((s, i) => (
          <Pulse key={s.name} x={stepX(i) + 8} y={STEPS[i].y} cls={`nsd6-t${i}`} accent="emerald" r={6} />
        ))}
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Data path                                                       */
/* ------------------------------------------------------------------ */

const ACCOUNTS = ["Dave", "Sgt Johnson", "Betty", "Col. Smithers"] as const;
const READER_Y = [144, 248, 352, 456];

const PATH_CSS = motionCss(10, [
  ...ACCOUNTS.map((_, i) => travel(`nsdp-r${i}`, 4 + i * 2, 74)),
  travel("nsdp-bus", 18, 34),
  travel("nsdp-a", 30, 0, 28),
  travel("nsdp-b", 40, 0, 28),
  travel("nsdp-c", 50, 0, 28),
  travel("nsdp-d", 60, 0, 28),
  travel("nsdp-no", 70, 196),
  flash("nsdp-x", 77, 12),
]);

/** Wall segments between the openings at each reader's height. */
const WALL: [number, number][] = [
  [86, 132],
  [156, 236],
  [260, 340],
  [364, 444],
  [468, 540],
];

export function DashboardDataPathDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Each agent's files are read by a small program running as that same agent. A root collector gathers the output into one store only I can read, and a web server running as me shows it over Tailscale. Agents can't reach the store or the page."
      }
    >
      <EditorialFrame
        id="nsd-path"
        w={880}
        h={598}
        eyebrow="From Their Files To My Phone"
        chips={[{ label: "Walled off", accent: "amber" }]}
        footerRight="Agents never reach the page"
      >
        <MotionStyle css={PATH_CSS} />

        <text x={20} y={76} className="fill-muted-foreground font-mono font-semibold" style={{ fontSize: 13 }}>
          FOUR AGENTS, FOUR macOS ACCOUNTS
        </text>

        {ACCOUNTS.map((name, i) => {
          const y = READER_Y[i] - 52;
          return (
            <g key={name}>
              <rect x={20} y={y} width={392} height={88} rx={9} className="fill-surface-2/60 stroke-amber-500/70" strokeWidth="2" />
              <text x={34} y={y + 24} className="fill-foreground font-heading font-semibold" style={{ fontSize: 16 }}>
                {name}
              </text>
              <rect x={32} y={y + 36} width={198} height={40} rx={6} className="fill-surface-1 stroke-cyan-500/50" />
              <text x={131} y={y + 53} textAnchor="middle" className="fill-foreground font-mono" style={{ fontSize: 12.5 }}>
                state.db · kanban.db
              </text>
              <text x={131} y={y + 69} textAnchor="middle" className="fill-foreground font-mono" style={{ fontSize: 12.5 }}>
                cron/
              </text>
              <FlowLine id="nsd-path" d={`M230,${y + 56} L254,${y + 56}`} accent="cyan" width={2} />
              <rect x={254} y={y + 36} width={146} height={40} rx={6} className="fill-surface-1 stroke-cyan-500" strokeWidth="1.75" />
              <text x={327} y={y + 53} textAnchor="middle" className="fill-foreground font-mono font-semibold" style={{ fontSize: 13 }}>
                reader
              </text>
              <text x={327} y={y + 69} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 12.5 }}>
                as that agent
              </text>
            </g>
          );
        })}

        {/* The wall, with a small opening for each reader */}
        {WALL.map(([top, bottom]) => (
          <rect key={top} x={438} y={top} width={12} height={bottom - top} rx={3} className="fill-amber-500/80" />
        ))}

        {/* Readers into one bus */}
        {READER_Y.map((y) => (
          <FlowLine key={y} id="nsd-path" d={`M400,${y} L486,${y}`} accent="cyan" width={2} arrow={false} />
        ))}
        <FlowLine id="nsd-path" d={`M486,${READER_Y[3]} L486,${READER_Y[0]}`} accent="cyan" width={2} arrow={false} />
        <FlowLine id="nsd-path" d="M486,144 L520,144" accent="cyan" width={2} />

        <NodePanel x={520} y={96} w={340} h={96} accent="violet" title="Root collector" titleSize={18} sub={["readers' output, plus logs,", "hardware and GitHub"]} subSize={13.5} />
        <FlowLine id="nsd-path" d="M690,192 L690,220" accent="cyan" width={2} />
        <NodePanel x={520} y={220} w={340} h={72} accent="emerald" emphasis title="One store" titleSize={18} sub={["only I can read it"]} subSize={13.5} />
        <FlowLine id="nsd-path" d="M690,292 L690,320" accent="cyan" width={2} />
        <NodePanel x={520} y={320} w={340} h={72} accent="cyan" title="Small web server" titleSize={18} sub={["runs as me, on 127.0.0.1"]} subSize={13.5} />
        <FlowLine id="nsd-path" d="M690,392 L690,420" accent="cyan" width={2} />
        <NodePanel x={520} y={420} w={340} h={54} accent="violet" title="Tailscale" titleSize={18} />
        <FlowLine id="nsd-path" d="M690,474 L690,502" accent="cyan" width={2} />
        <NodePanel x={520} y={502} w={340} h={54} accent="primary" emphasis title="My phone or laptop" titleSize={18} />

        {/* The attempt that goes nowhere */}
        <FlowLine id="nsd-path" d="M216,496 L216,524 L430,524" accent="red" dashed width={2} arrow={false} />
        <path d="M424,515 L442,533 M442,515 L424,533" className="stroke-red-500" strokeWidth="3.5" fill="none" />
        <circle cx={433} cy={524} r={17} className="nsdp-x fill-red-500/30" />
        <text x={20} y={548} className="fill-destructive font-mono font-semibold" style={{ fontSize: 13.5 }}>
          agents can&apos;t reach the store or the page
        </text>

        {READER_Y.map((y, i) => (
          <Pulse key={y} x={412} y={y} cls={`nsdp-r${i}`} accent="cyan" />
        ))}
        <Pulse x={486} y={144} cls="nsdp-bus" accent="cyan" />
        <Pulse x={690} y={192} cls="nsdp-a" accent="cyan" />
        <Pulse x={690} y={292} cls="nsdp-b" accent="cyan" />
        <Pulse x={690} y={392} cls="nsdp-c" accent="cyan" />
        <Pulse x={690} y={474} cls="nsdp-d" accent="cyan" />
        <Pulse x={226} y={524} cls="nsdp-no" accent="red" />
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Life of one tap                                                 */
/* ------------------------------------------------------------------ */

const TAP: { title: string; sub: string; accent: DiagramAccent }[] = [
  { title: "A card shows the exact action", sub: "the whole thing, before any yes", accent: "cyan" },
  { title: "I tap Approve", sub: "the tap carries a fingerprint of the card", accent: "primary" },
  { title: "Web server checks the tap", sub: "who taps, and from which page", accent: "cyan" },
  { title: "Root helper checks it all again", sub: "works out the fingerprint itself", accent: "violet" },
  { title: "The job runs, once", sub: "only when everything holds", accent: "emerald" },
  { title: "The page tells the result", sub: "back where I tapped", accent: "emerald" },
];

const tapY = (i: number) => 66 + i * 100;

const TAP_CSS = motionCss(16, [
  // first loop: the fingerprint matches
  ...[0, 1, 2, 3, 4].map((i) => travel(`nsdt-a${i}`, 3 + i * 8, 0, 28)),
  flash("nsdt-ok", 46, 8),
  // second loop: the action changed, so the tap is turned away
  ...[0, 1, 2].map((i) => travel(`nsdt-b${i}`, 53 + i * 8, 0, 28)),
  flash("nsdt-no", 78, 10),
  travel("nsdt-side", 80, 80),
  travel("nsdt-up", 86, 0, -238),
  travel("nsdt-back", 92, -100),
]);

export function LifeOfOneTapDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "One approval, from card to result. The web server decides nothing. A root helper works out the fingerprint again and rechecks everything, and if the action changed in between, nothing runs and the card asks again."
      }
    >
      <EditorialFrame
        id="nsd-tap"
        w={880}
        h={692}
        eyebrow="The Life Of One Tap"
        chips={[{ label: "Root decides", accent: "violet" }]}
        footerRight="Changed means ask again"
      >
        <MotionStyle css={TAP_CSS} />

        {TAP.map((s, i) => (
          <g key={s.title}>
            <NodePanel x={40} y={tapY(i)} w={480} h={72} accent={s.accent} emphasis={i === 3} title={s.title} titleSize={18} sub={[s.sub]} subSize={14} />
            <StepBadge cx={70} cy={tapY(i) + 36} n={i + 1} accent={s.accent} />
          </g>
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <FlowLine key={i} id="nsd-tap" d={`M280,${tapY(i) + 72} L280,${tapY(i + 1)}`} accent={i < 3 ? "cyan" : "emerald"} width={2} />
        ))}
        <text x={294} y={456} className="fill-success font-mono font-semibold" style={{ fontSize: 14 }}>
          it matches
        </text>

        {/* Side branch */}
        <FlowLine id="nsd-tap" d="M520,402 L600,402" accent="red" width={2} />
        <text x={560} y={390} textAnchor="middle" className="fill-destructive font-mono font-semibold" style={{ fontSize: 14 }}>
          no
        </text>
        <NodePanel x={600} y={350} w={240} h={104} accent="red" emphasis title="Nothing runs" titleSize={19} sub={["the action changed", "in between"]} subSize={14} />
        <FlowLine id="nsd-tap" d="M720,350 L720,102 L520,102" accent="red" dashed width={2} />
        <rect x={632} y={206} width={176} height={40} rx={8} className="fill-surface-1 stroke-red-500/60" />
        <text x={720} y={231} textAnchor="middle" className="fill-destructive font-mono font-semibold" style={{ fontSize: 14 }}>
          card asks again
        </text>

        <rect x={40} y={tapY(4)} width={480} height={72} rx={9} className="nsdt-ok fill-emerald-500/25" />
        <rect x={600} y={350} width={240} height={104} rx={9} className="nsdt-no fill-red-500/30" />

        {[0, 1, 2, 3, 4].map((i) => (
          <Pulse key={i} x={280} y={tapY(i) + 72} cls={`nsdt-a${i}`} accent={i < 3 ? "cyan" : "emerald"} r={6} />
        ))}
        {[0, 1, 2].map((i) => (
          <Pulse key={i} x={280} y={tapY(i) + 72} cls={`nsdt-b${i}`} accent="amber" r={6} />
        ))}
        <Pulse x={520} y={402} cls="nsdt-side" accent="red" r={6} />
        <Pulse x={720} y={340} cls="nsdt-up" accent="red" r={6} />
        <Pulse x={620} y={102} cls="nsdt-back" accent="red" r={6} />
      </EditorialFrame>
    </DiagramLightbox>
  );
}
