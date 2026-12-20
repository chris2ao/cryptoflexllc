/**
 * "Local AI isn't private until your other AI tools are locked out" post
 * diagrams, part 2: the two checks at every start, trial to switch to
 * delete, how far a GitHub token reaches, and the three levels of effort.
 */

import { DiagramLightbox } from "./diagram-lightbox";
import { EditorialFrame, FlowLine, NodePanel, SectionLabel, StepBadge } from "./diagram-editorial";
import { MotionStyle, growFrames, litFrames } from "./diagram-mac-studio-motion";
import { Note, Pulse, motionCss, routeFrames, type DiagramProps } from "./diagram-local-ai-kit";

/* ------------------------------------------------------------------ */
/* 5. Two checks at every start                                        */
/* ------------------------------------------------------------------ */

const CHECKS_CSS = motionCss(
  14,
  ["lai-c-1", "lai-c-2", "lai-c-3", "lai-c-ok", "lai-c-stop", "lai-c-p1", "lai-c-p2", "lai-c-p3"],
  [
    litFrames("lai-c-1", 3, 0.3),
    litFrames("lai-c-2", 24, 0.3),
    litFrames("lai-c-3", 44, 0.3),
    litFrames("lai-c-ok", 66, 0.3),
    litFrames("lai-c-stop", 84, 0.3),
    routeFrames("lai-c-p1", 17, 5, [[28, 0]]),
    routeFrames("lai-c-p2", 37, 5, [[28, 0]]),
    routeFrames("lai-c-p3", 58, 6, [[0, 54]]),
  ]
);

export function LocalAiTwoChecksDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Every start runs both checks. The one from outside can prove a folder is closed. Only the one from inside can find a single file with a permission of its own."
      }
    >
      <EditorialFrame
        id="lai-chk"
        w={880}
        h={408}
        eyebrow="Two Checks at Every Start"
        chips={[
          { label: "stops", accent: "red" },
          { label: "opens", accent: "emerald" },
        ]}
        footerRight="Checked, then trusted"
      >
        <MotionStyle css={CHECKS_CSS} />
        <g className="lai-c-1">
          <NodePanel x={24} y={78} w={264} h={152} accent="cyan" emphasis title="From outside" sub={["runs as my everyday account", "tries every private place", "wants: refused, every time"]} titleSize={20} subSize={13} />
          <StepBadge cx={50} cy={104} n={1} accent="cyan" />
        </g>
        <FlowLine id="lai-chk" d="M288,154 L318,154" accent="muted" width={2} />
        <g className="lai-c-2">
          <NodePanel x={320} y={78} w={240} h={152} accent="amber" title="Password" sub={["Windows asks for it", "nothing stores it"]} titleSize={20} subSize={13} />
          <StepBadge cx={346} cy={104} n={2} accent="amber" />
        </g>
        <FlowLine id="lai-chk" d="M560,154 L590,154" accent="muted" width={2} />
        <g className="lai-c-3">
          <NodePanel x={592} y={78} w={264} h={152} accent="emerald" emphasis title="From inside" sub={["runs as the new account", "reads its files' permissions", "wants: nobody else listed"]} titleSize={20} subSize={13} />
          <StepBadge cx={618} cy={104} n={3} accent="emerald" />
        </g>

        <FlowLine id="lai-chk" d="M156,230 L156,286" accent="red" dashed width={2} />
        <Note x={170} y={262} anchor="start" accent="red">something opened</Note>
        <path d="M630,230 L630,313 Q630,321 622,321 L524,321" fill="none" className="stroke-red-500/50" strokeWidth={2} strokeDasharray="5 4" markerEnd="url(#lai-chk-arrow-red)" />
        <Note x={618} y={262} anchor="end" accent="red">someone else listed</Note>
        <FlowLine id="lai-chk" d="M760,230 L760,286" accent="emerald" width={2} />
        <Note x={774} y={262} anchor="start" accent="emerald">both clean</Note>

        <g className="lai-c-stop">
          <NodePanel x={24} y={288} w={498} h={66} accent="red" emphasis title="Doesn&apos;t start" sub={["and names the file or folder that is open"]} titleSize={18} subSize={13} />
        </g>
        <g className="lai-c-ok">
          <NodePanel x={664} y={288} w={192} h={66} accent="emerald" emphasis title="Local AI opens" titleSize={18} />
        </g>

        <Pulse x={288} y={154} name="lai-c-p1" accent="cyan" />
        <Pulse x={560} y={154} name="lai-c-p2" accent="amber" />
        <Pulse x={760} y={232} name="lai-c-p3" accent="emerald" />
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Trial, switch, delete                                            */
/* ------------------------------------------------------------------ */

const STAGES = [
  { title: "Trial", accent: "cyan", sub: ["a made-up project", "made-up chats", "one bad file, planted"], chats: "untouched", chatsAccent: "muted" },
  { title: "Switch", accent: "amber", sub: ["settings move", "two search keys move", "no chat moves"], chats: "untouched", chatsAccent: "muted" },
  { title: "Delete", accent: "red", sub: ["list, counts and sizes", "I type yes", "then search for copies"], chats: "gone", chatsAccent: "red" },
] as const;

const GATES = [
  { x: 287, top: "security", bottom: "review" },
  { x: 593, top: "I say", bottom: "it works" },
];

const STAGES_CSS = motionCss(
  14,
  ["lai-t-0", "lai-t-1", "lai-t-2", "lai-t-g0", "lai-t-g1", "lai-t-bar"],
  [
    litFrames("lai-t-0", 4, 0.3),
    litFrames("lai-t-g0", 24, 0.3),
    litFrames("lai-t-1", 36, 0.3),
    litFrames("lai-t-g1", 54, 0.3),
    litFrames("lai-t-2", 66, 0.3),
    growFrames("lai-t-bar", 8),
  ]
);

export function LocalAiTrialSwitchDeleteDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The same three steps in another order would have been a gamble. My real chats weren't touched until the new account had survived a trial, a security review and real use."
      }
    >
      <EditorialFrame
        id="lai-move"
        w={880}
        h={404}
        eyebrow="Trial, Switch, Delete"
        chips={[{ label: "two gates", accent: "amber" }]}
        footerRight="Deleting comes last"
      >
        <MotionStyle css={STAGES_CSS} />
        {STAGES.map((stage, i) => (
          <g key={stage.title} className={`lai-t-${i}`}>
            <NodePanel x={24 + i * 306} y={84} w={220} h={166} accent={stage.accent} emphasis title={stage.title} sub={[...stage.sub]} titleSize={22} subSize={13} />
            <StepBadge cx={50 + i * 306} cy={110} n={i + 1} accent={stage.accent} />
          </g>
        ))}
        {GATES.map((gate, i) => (
          <g key={gate.x}>
            <FlowLine id="lai-move" d={`M${gate.x - 43},167 L${gate.x + 41},167`} accent="amber" width={2} />
            <g className={`lai-t-g${i}`}>
              <Note x={gate.x} y={136} accent="amber" bold size={13}>{gate.top}</Note>
              <Note x={gate.x} y={153} accent="amber" bold size={13}>{gate.bottom}</Note>
            </g>
          </g>
        ))}

        <SectionLabel x={24} y={290} label="My old chats meanwhile" accent="muted" fontSize={13} />
        {STAGES.map((stage, i) => (
          <NodePanel key={stage.title} x={24 + i * 306} y={304} w={220} h={44} accent={stage.chatsAccent} variant={i === 2 ? "dashed" : "solid"} title={stage.chats} titleSize={17} />
        ))}
        <rect x={244} y={324} width={86} height={4} className="fill-foreground/20" />
        <rect x={550} y={324} width={86} height={4} className="fill-foreground/20" />
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 7. How far a token reaches                                          */
/* ------------------------------------------------------------------ */

const REPOS = [
  { name: "blog", isPublic: true, isPicked: false },
  { name: "open-tool", isPublic: true, isPicked: false },
  { name: "web-app", isPublic: false, isPicked: true },
  { name: "dashboard", isPublic: false, isPicked: true },
  { name: "finances", isPublic: false, isPicked: false },
  { name: "family-site", isPublic: false, isPicked: false },
  { name: "client-work", isPublic: false, isPicked: false },
  { name: "home-lab", isPublic: false, isPicked: false },
];

const TOKEN_CSS = motionCss(
  14,
  ["lai-k-p1", "lai-k-p2", ...REPOS.map((_, i) => `lai-k-b${i}`), ...REPOS.map((_, i) => `lai-k-s${i}`)],
  [
    routeFrames("lai-k-p1", 3, 6, [[76, 0]]),
    routeFrames("lai-k-p2", 46, 6, [[76, 0]]),
    ...REPOS.map((_, i) => litFrames(`lai-k-b${i}`, 11 + i * 3, 0.35)),
    ...REPOS.map((_, i) => litFrames(`lai-k-s${i}`, 54 + i * 3, 0.35)),
  ]
);

interface RepoTileProps {
  x: number;
  y: number;
  name: string;
  tone: "open" | "public" | "picked" | "hidden";
}

const TILE_BOX = {
  open: "fill-red-500/15 stroke-red-500",
  public: "fill-foreground/5 stroke-foreground/40",
  picked: "fill-emerald-500/15 stroke-emerald-500",
  hidden: "fill-transparent stroke-foreground/25",
} as const;
const TILE_NOTE = { open: "can be read", public: "public anyway", picked: "you picked it", hidden: "not found" } as const;
const TILE_ACCENT = { open: "red", public: "muted", picked: "emerald", hidden: "muted" } as const;

function RepoTile({ x, y, name, tone }: RepoTileProps) {
  return (
    <g>
      <rect x={x} y={y} width={129} height={52} rx={7} className={TILE_BOX[tone]} strokeWidth={1.5} strokeDasharray={tone === "hidden" ? "5 4" : undefined} />
      <text x={x + 64.5} y={y + 23} textAnchor="middle" className={`${tone === "hidden" ? "fill-muted-foreground" : "fill-foreground"} font-mono font-bold`} style={{ fontSize: 13.5 }}>
        {name}
      </text>
      <Note x={x + 64.5} y={y + 41} accent={TILE_ACCENT[tone]} size={12.5}>{TILE_NOTE[tone]}</Note>
    </g>
  );
}

const tileX = (i: number) => 310 + (i % 4) * 139;

export function LocalAiTokenReachDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The same eight example repos behind two kinds of sign-in. Public repos are readable either way. Neither token matters for a repo that is already cloned where the tool can open it."
      }
    >
      <EditorialFrame
        id="lai-tok"
        w={880}
        h={474}
        eyebrow="How Far a GitHub Sign-In Reaches"
        chips={[
          { label: "fine-grained", accent: "emerald" },
          { label: "broad", accent: "red" },
        ]}
        footerRight="Example repo names"
      >
        <MotionStyle css={TOKEN_CSS} />
        <NodePanel x={24} y={64} w={204} h={116} accent="red" emphasis terminal title="gh auth login" sub={["scope: repo", "all you can reach"]} titleSize={18} subSize={13} />
        <FlowLine id="lai-tok" d="M228,122 L304,122" accent="red" width={2} />
        {REPOS.map((repo, i) => (
          <g key={repo.name} className={`lai-k-b${i}`}>
            <RepoTile x={tileX(i)} y={64 + Math.floor(i / 4) * 64} name={repo.name} tone={repo.isPublic ? "public" : "open"} />
          </g>
        ))}

        <NodePanel x={24} y={214} w={204} h={116} accent="emerald" emphasis terminal title="Fine-grained" sub={["only selected repos", "expires on a date"]} titleSize={18} subSize={13} />
        <FlowLine id="lai-tok" d="M228,272 L304,272" accent="emerald" width={2} />
        {REPOS.map((repo, i) => (
          <g key={repo.name} className={`lai-k-s${i}`}>
            <RepoTile x={tileX(i)} y={214 + Math.floor(i / 4) * 64} name={repo.name} tone={repo.isPublic ? "public" : repo.isPicked ? "picked" : "hidden"} />
          </g>
        ))}

        <NodePanel x={24} y={358} w={832} h={62} accent="amber" title="Already cloned to your disk? Then no token is involved." sub={["that copy is a normal file, so only the account it belongs to can protect it"]} titleSize={17} subSize={13} />

        <Pulse x={228} y={122} name="lai-k-p1" accent="red" />
        <Pulse x={228} y={272} name="lai-k-p2" accent="emerald" />
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 8. Pick your level                                                  */
/* ------------------------------------------------------------------ */

const LEVELS = [
  { title: "Flip two settings", accent: "cyan", h: 182, stops: ["stray reads by the", "tools' own file access"], open: ["scripts and shell", "commands"] },
  { title: "Scope the token", accent: "amber", h: 234, stops: ["private repos pulled", "through GitHub"], open: ["anything already", "on your disk"] },
  { title: "Second account", accent: "emerald", h: 286, stops: ["every program that", "runs as you"], open: ["screen, clipboard,", "shared projects"] },
] as const;

const LEVEL_FLOOR = 372;

const LEVELS_CSS = motionCss(
  12,
  ["lai-v-0", "lai-v-1", "lai-v-2"],
  [litFrames("lai-v-0", 5, 0.35), litFrames("lai-v-1", 24, 0.35), litFrames("lai-v-2", 43, 0.35)]
);

export function LocalAiPickYourLevelDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Three steps, smallest first. Each one closes something the others don't, and each leaves something open."
      }
    >
      <EditorialFrame
        id="lai-lvl"
        w={880}
        h={424}
        eyebrow="Pick Your Level"
        chips={[{ label: "small to big", accent: "muted" }]}
        footerRight="Each step stands alone"
      >
        <MotionStyle css={LEVELS_CSS} />
        {LEVELS.map((level, i) => {
          const x = 24 + i * 282;
          const y = LEVEL_FLOOR - level.h;
          const inner = y + (level.h - 182) / 2 - 6;
          return (
            <g key={level.title} className={`lai-v-${i}`}>
              <NodePanel x={x} y={y} w={268} h={level.h} accent={level.accent} emphasis={i === 2} title="" titleSize={1} />
              <text x={x + 24} y={inner + 38} className="fill-foreground font-heading font-semibold" style={{ fontSize: 20 }}>
                {level.title}
              </text>
              <Note x={x + 24} y={inner + 68} anchor="start" accent={level.accent} bold size={13}>stops</Note>
              <Note x={x + 24} y={inner + 86} anchor="start" size={13}>{level.stops[0]}</Note>
              <Note x={x + 24} y={inner + 104} anchor="start" size={13}>{level.stops[1]}</Note>
              <Note x={x + 24} y={inner + 130} anchor="start" accent="red" bold size={13}>still open</Note>
              <Note x={x + 24} y={inner + 148} anchor="start" size={13}>{level.open[0]}</Note>
              <Note x={x + 24} y={inner + 166} anchor="start" size={13}>{level.open[1]}</Note>
              <StepBadge cx={x + 238} cy={y + 30} n={i + 1} accent={level.accent} />
            </g>
          );
        })}
      </EditorialFrame>
    </DiagramLightbox>
  );
}
