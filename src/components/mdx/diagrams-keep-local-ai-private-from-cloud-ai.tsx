/**
 * "Local AI isn't private until your other AI tools are locked out" post
 * diagrams, part 1: what stays home, what is open by default, what the
 * encryption left open, and the two Windows accounts. Part 2 (checks, move,
 * tokens, levels) is in diagrams-keep-local-ai-private-from-cloud-ai-setup.tsx.
 */

import { DiagramLightbox } from "./diagram-lightbox";
import { Chip, EditorialFrame, FlowLine, NodePanel, SectionLabel } from "./diagram-editorial";
import { MotionStyle, litFrames } from "./diagram-mac-studio-motion";
import { Note, Pulse, motionCss, routeFrames, type DiagramProps } from "./diagram-local-ai-kit";

/* ------------------------------------------------------------------ */
/* 1. Which work stays home                                            */
/* ------------------------------------------------------------------ */

const HOME_ROWS = [
  { title: "Family finances", sub: "accounts, balances, bills" },
  { title: "Family history", sub: "names and dates of living people" },
  { title: "Security work", sub: "logs, captures, unpatched findings" },
  { title: "Client and NDA work", sub: "the contract says who may see it" },
];

const CLOUD_ROWS = [
  { title: "Blog and website", sub: "public the day it ships" },
  { title: "Open source code", sub: "already on GitHub" },
  { title: "Research and learning", sub: "nothing about me in it" },
  { title: "Throwaway scripts", sub: "made-up data only" },
];

const HOME_CSS = motionCss(
  14,
  ["lai-h-0", "lai-h-1", "lai-h-2", "lai-h-3"],
  [0, 1, 2, 3].map((i) => litFrames(`lai-h-${i}`, 6 + i * 11, 0.3))
);

export function LocalAiWhatStaysHomeDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "One way to sort the work: by who else would receive it, and whether you're allowed to send it to them."
      }
    >
      <EditorialFrame
        id="lai-home"
        w={880}
        h={478}
        eyebrow="Which Work Stays Home"
        chips={[
          { label: "cloud model", accent: "cyan" },
          { label: "local model", accent: "emerald" },
        ]}
        footerRight="Sort before you paste"
      >
        <MotionStyle css={HOME_CSS} />
        <NodePanel
          x={24}
          y={62}
          w={832}
          h={64}
          accent="amber"
          emphasis
          title="Who else would receive this, and may I send it to them?"
          sub={["ask it before the first paste"]}
          titleSize={19}
          subSize={12.5}
        />
        <FlowLine id="lai-home" d="M232,126 L232,170" accent="emerald" width={2} />
        <FlowLine id="lai-home" d="M648,126 L648,170" accent="cyan" width={2} />
        <Note x={246} y={153} anchor="start" accent="emerald" bold>
          nobody else
        </Note>
        <Note x={662} y={153} anchor="start" accent="cyan" bold>
          fine either way
        </Note>
        {HOME_ROWS.map((row, i) => (
          <g key={row.title} className={`lai-h-${i}`}>
            <NodePanel
              x={24}
              y={172 + i * 64}
              w={404}
              h={56}
              accent="emerald"
              align="left"
              title={row.title}
              sub={[row.sub]}
              titleSize={17}
              subSize={13}
            />
          </g>
        ))}
        {CLOUD_ROWS.map((row, i) => (
          <g key={row.title} className={`lai-h-${i}`}>
            <NodePanel
              x={452}
              y={172 + i * 64}
              w={404}
              h={56}
              accent="cyan"
              align="left"
              title={row.title}
              sub={[row.sub]}
              titleSize={17}
              subSize={13}
            />
          </g>
        ))}
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Open by default                                                  */
/* ------------------------------------------------------------------ */

const OPEN_FILES = [
  { title: "Local AI chats", sub: "plain text transcripts", accent: "red", emphasis: true },
  { title: "Tool outputs", sub: "and copies of edited files", accent: "red", emphasis: false },
  { title: "Cloned private repos", sub: "just folders on a disk", accent: "amber", emphasis: false },
  { title: "Keys and .env files", sub: "if they're in your folder", accent: "amber", emphasis: false },
] as const;

const OPEN_CSS = motionCss(
  14,
  ["lai-o-a", "lai-o-b", "lai-o-c", "lai-o-d", "lai-o-cc", "lai-o-cx", "lai-o-cloud"],
  [
    routeFrames("lai-o-a", 4, 9, [[30, 0], [30, 35], [66, 35]]),
    routeFrames("lai-o-b", 22, 7, [[72, 0]]),
    routeFrames("lai-o-c", 46, 9, [[30, 0], [30, 19], [66, 19]]),
    routeFrames("lai-o-d", 64, 7, [[72, 0]]),
    litFrames("lai-o-cc", 14, 0.35),
    litFrames("lai-o-cx", 56, 0.35),
    litFrames("lai-o-cloud", 30, 0.35),
  ]
);

export function LocalAiOpenByDefaultDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Out of the box. Every program you start runs as the same Windows user, so a cloud assistant can open the local model's chats like any other file. What it reads goes to its provider as part of the conversation."
      }
    >
      <EditorialFrame
        id="lai-open"
        w={880}
        h={462}
        eyebrow="Out of the Box"
        chips={[
          { label: "can be read", accent: "red" },
          { label: "cloud tools", accent: "cyan" },
        ]}
        footerRight="One user, one set of files"
      >
        <MotionStyle css={OPEN_CSS} />
        <rect x={24} y={62} width={592} height={346} rx={12} className="fill-foreground/[0.02] stroke-foreground/30" strokeWidth={1.5} strokeDasharray="7 5" />
        <SectionLabel x={44} y={90} label="Your Windows account" accent="muted" fontSize={13} />

        {OPEN_FILES.map((file, i) => (
          <NodePanel
            key={file.title}
            x={44}
            y={108 + i * 72}
            w={246}
            h={62}
            accent={file.accent}
            emphasis={file.emphasis}
            align="left"
            title={file.title}
            sub={[file.sub]}
            titleSize={17}
            subSize={12.5}
          />
        ))}

        {/* Files to tools: one shared rail, because nothing sorts them */}
        {OPEN_FILES.map((file, i) => (
          <FlowLine key={file.title} id="lai-open" d={`M290,${139 + i * 72} L326,${139 + i * 72}`} accent="red" arrow={false} width={2} />
        ))}
        <FlowLine id="lai-open" d="M326,139 L326,355" accent="red" arrow={false} width={2} />
        <FlowLine id="lai-open" d="M326,174 L360,174" accent="red" width={2} />
        <FlowLine id="lai-open" d="M326,302 L360,302" accent="red" width={2} />

        <g className="lai-o-cc">
          <NodePanel x={362} y={122} w={232} h={104} accent="cyan" terminal title="Claude Code" sub={["auto mode reads outside", "the project, no question"]} titleSize={18} subSize={12.5} />
        </g>
        <g className="lai-o-cx">
          <NodePanel x={362} y={250} w={232} h={104} accent="cyan" terminal title="Codex" sub={["writes are fenced in,", "reads are broad"]} titleSize={18} subSize={12.5} />
        </g>
        <Note x={478} y={384}>and any other program you run</Note>

        <FlowLine id="lai-open" d="M594,174 L670,174" accent="violet" width={2} />
        <FlowLine id="lai-open" d="M594,302 L670,302" accent="violet" width={2} />
        <g className="lai-o-cloud">
          <NodePanel x={672} y={108} w={184} h={278} accent="violet" emphasis title="The provider" sub={["gets whatever", "became part of", "the conversation"]} titleSize={19} subSize={13} />
        </g>

        <Pulse x={296} y={139} name="lai-o-a" accent="red" />
        <Pulse x={596} y={174} name="lai-o-b" accent="red" />
        <Pulse x={296} y={283} name="lai-o-c" accent="amber" />
        <Pulse x={596} y={302} name="lai-o-d" accent="amber" />
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 3. What the encryption left open                                    */
/* ------------------------------------------------------------------ */

const SEAL_CELLS = [0, 1, 2, 3, 4, 5, 6, 7, 8];
const SEALED_CELLS = 6;
/** Three lines arrive, then the watcher passes: at 30 percent and at 60 percent. */
const arrivesAt = (i: number) => 4 + i * 5 + Math.floor(i / 3) * 15;
const sealedAt = (i: number) => (i < 3 ? 30 : 60);

const SEAL_CSS = motionCss(
  15,
  [...SEAL_CELLS.map((i) => `lai-s-in${i}`), ...SEAL_CELLS.slice(0, SEALED_CELLS).map((i) => `lai-s-on${i}`), "lai-s-b1", "lai-s-b2", "lai-s-gap"],
  [
    ...SEAL_CELLS.map((i) => litFrames(`lai-s-in${i}`, arrivesAt(i), 0.08)),
    ...SEAL_CELLS.slice(0, SEALED_CELLS).map((i) => litFrames(`lai-s-on${i}`, sealedAt(i), 0)),
    litFrames("lai-s-b1", 62, 0.1),
    litFrames("lai-s-b2", 76, 0.1),
    litFrames("lai-s-gap", 84, 0.35),
  ]
);

function ChatLine({ x, sealed }: { x: number; sealed: boolean }) {
  return (
    <g>
      <rect x={x} y={100} width={82} height={84} rx={8} className={sealed ? "fill-surface-2 stroke-emerald-500" : "fill-surface-2 stroke-red-500"} strokeWidth={1.75} />
      <rect x={x} y={100} width={82} height={84} rx={8} className={sealed ? "fill-emerald-500/10" : "fill-red-500/10"} />
      {[0, 1, 2].map((row) => (
        <rect key={row} x={x + 12} y={114 + row * 13} width={sealed ? 58 : [58, 44, 52][row]} height={6} rx={sealed ? 0 : 3} className={sealed ? "fill-emerald-500/45" : "fill-red-500/45"} />
      ))}
      <Note x={x + 41} y={172} accent={sealed ? "emerald" : "red"} bold size={13}>
        {sealed ? "sealed" : "plain"}
      </Note>
    </g>
  );
}

export function LocalAiEncryptionGapsDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The encryption sealed the chat in passes, so the newest lines were always plain. Tool outputs and file copies were never sealed, and the key sat inside the same Windows user."
      }
    >
      <EditorialFrame
        id="lai-seal"
        w={880}
        h={430}
        eyebrow="What the Encryption Left Open"
        eyebrowAccent="red"
        chips={[
          { label: "readable", accent: "red" },
          { label: "sealed", accent: "emerald" },
        ]}
        footerRight="One pass every 30 seconds"
      >
        <MotionStyle css={SEAL_CSS} />
        <Note x={24} y={84} anchor="start" size={13}>the active chat, newest line on the right</Note>
        {SEAL_CELLS.map((i) => (
          <g key={i} className={`lai-s-in${i}`}>
            <ChatLine x={24 + i * 93.75} sealed={false} />
            {i < SEALED_CELLS && (
              <g className={`lai-s-on${i}`}>
                <ChatLine x={24 + i * 93.75} sealed />
              </g>
            )}
          </g>
        ))}
        <g className="lai-s-b1">
          <path d="M24,198 L24,206 L574,206 L574,198" className="stroke-emerald-500/60" strokeWidth={1.5} fill="none" />
          <Note x={299} y={226} accent="emerald" bold>the watcher has been here</Note>
        </g>
        <g className="lai-s-b2">
          <path d="M586,198 L586,206 L856,206 L856,198" className="stroke-red-500/60" strokeWidth={1.5} fill="none" />
          <Note x={721} y={226} accent="red" bold>readable until the next pass</Note>
        </g>

        <SectionLabel x={24} y={268} label="Still within reach" accent="red" fontSize={13} />
        <NodePanel x={24} y={284} w={248} h={88} accent="red" title="Tool outputs" sub={["never sealed: what", "each command printed"]} titleSize={17} subSize={12.5} />
        <NodePanel x={288} y={284} w={248} h={88} accent="red" title="File copies" sub={["never sealed: kept so", "an edit can be rewound"]} titleSize={17} subSize={12.5} />
        <g className="lai-s-gap">
          <NodePanel x={552} y={284} w={304} h={88} accent="red" emphasis title="The key" sub={["behind a password, but unlocked", "for the same Windows user"]} titleSize={19} subSize={13} />
        </g>
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Two accounts                                                     */
/* ------------------------------------------------------------------ */

const ACCOUNTS_CSS = motionCss(
  14,
  ["lai-a-try", "lai-a-try2", "lai-a-no", "lai-a-down1", "lai-a-down2", "lai-a-shared"],
  [
    routeFrames("lai-a-try", 5, 8, [[78, 0]]),
    routeFrames("lai-a-try2", 27, 8, [[78, 0]]),
    litFrames("lai-a-no", 13, 0.25),
    routeFrames("lai-a-down1", 52, 8, [[0, 46]]),
    routeFrames("lai-a-down2", 58, 8, [[0, 46]]),
    litFrames("lai-a-shared", 60, 0.35),
  ]
);

const EVERYDAY = [
  { title: "Claude Code", sub: "cloud model" },
  { title: "Codex", sub: "cloud model" },
  { title: "Browser, editor, the rest", sub: "everything else I run" },
];

const PRIVATE = [
  { title: "Chats and transcripts", sub: "every session" },
  { title: "Tool outputs, file copies", sub: "temp files and logs too" },
  { title: "Model server and editor", sub: "run as this account" },
];

export function LocalAiTwoAccountsDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Two Windows accounts on one PC. My everyday account asks for a chat file and Windows refuses, whichever program is asking. The projects folder is the one place both can open, because I wanted it that way."
      }
    >
      <EditorialFrame
        id="lai-acct"
        w={880}
        h={500}
        eyebrow="Two Accounts, One PC"
        chips={[
          { label: "local AI", accent: "emerald" },
          { label: "everyday", accent: "cyan" },
        ]}
        footerRight="Windows does the refusing"
      >
        <MotionStyle css={ACCOUNTS_CSS} />
        <rect x={24} y={62} width={326} height={280} rx={12} className="fill-cyan-500/[0.04] stroke-cyan-500/50" strokeWidth={1.5} />
        <rect x={530} y={62} width={326} height={280} rx={12} className="fill-emerald-500/[0.05] stroke-emerald-500" strokeWidth={2} />
        <SectionLabel x={42} y={90} label="My everyday account" accent="cyan" fontSize={13} />
        <SectionLabel x={548} y={90} label="The local AI's account" accent="emerald" fontSize={13} />
        {EVERYDAY.map((item, i) => (
          <NodePanel key={item.title} x={42} y={106 + i * 74} w={290} h={62} accent="cyan" align="left" title={item.title} sub={[item.sub]} titleSize={17} subSize={12.5} />
        ))}
        {PRIVATE.map((item, i) => (
          <NodePanel key={item.title} x={548} y={106 + i * 74} w={290} h={62} accent="emerald" align="left" title={item.title} sub={[item.sub]} titleSize={17} subSize={12.5} />
        ))}

        {/* The wall */}
        <rect x={433} y={62} width={14} height={280} rx={4} className="fill-amber-500/25 stroke-amber-500" strokeWidth={1.5} />
        <FlowLine id="lai-acct" d="M350,137 L430,137" accent="red" width={2} />
        <FlowLine id="lai-acct" d="M350,211 L430,211" accent="red" width={2} />
        <g className="lai-a-no">
          <Note x={391} y={125} accent="red" bold size={13}>refused</Note>
          <Note x={391} y={199} accent="red" bold size={13}>refused</Note>
        </g>
        <Note x={488} y={166} accent="amber" bold size={13}>Windows</Note>
        <Note x={488} y={184} accent="amber" size={12.5}>checks</Note>
        <Note x={488} y={202} accent="amber" size={12.5}>every</Note>
        <Note x={488} y={220} accent="amber" size={12.5}>open</Note>

        {/* Shared on purpose */}
        <FlowLine id="lai-acct" d="M187,342 L187,388" accent="cyan" width={2} />
        <FlowLine id="lai-acct" d="M693,342 L693,388" accent="emerald" width={2} />
        <g className="lai-a-shared">
          <NodePanel x={24} y={390} w={832} h={58} accent="muted" title="Shared projects folder" sub={["open to both on purpose: each side can read and change what the other wrote"]} titleSize={17} subSize={12.5} />
        </g>

        <Pulse x={352} y={137} name="lai-a-try" accent="red" />
        <Pulse x={352} y={211} name="lai-a-try2" accent="red" />
        <Pulse x={187} y={342} name="lai-a-down1" accent="cyan" />
        <Pulse x={693} y={342} name="lai-a-down2" accent="emerald" />
        <Chip x={405} y={348} label="the wall" accent="amber" filled fontSize={11} />
      </EditorialFrame>
    </DiagramLightbox>
  );
}
