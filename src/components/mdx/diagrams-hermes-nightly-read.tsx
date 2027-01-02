import { DiagramLightbox } from "./diagram-lightbox";

import {
  EditorialFrame,
  NodePanel,
  FlowLine,
  SectionLabel,
} from "./diagram-editorial";

import { MotionStyle, lit, motionCss, type Anim } from "./diagram-hermes-deployment-motion";

interface DiagramProps {
  caption?: string;
}

/** A token that is hidden at rest, then moves through timed points once per loop. */
function path(name: string, stops: [number, number, number, number][]): Anim {
  const first = stops[0];
  const last = stops[stops.length - 1];
  const body = stops
    .map(([at, dx, dy, o]) => `${at}% { transform: translate(${dx}px, ${dy}px); opacity: ${o}; }`)
    .join(" ");
  return {
    name,
    base: "0",
    frames: `@keyframes ${name} { 0% { transform: translate(${first[1]}px, ${first[2]}px); opacity: 0; } ${body} 100% { transform: translate(${last[1]}px, ${last[2]}px); opacity: 0; } }`,
  };
}

/* ---------------------------------------------------------------- funnel */

const BINS = [
  { x: 103, cx: 211, count: "149", label: "look", rule: "chosen first: every one", box: "fill-surface-1 stroke-amber-500", text: "fill-warning" },
  { x: 332, cx: 440, count: "70", label: "workaround", rule: "chosen next: up to 20", box: "fill-surface-1 stroke-cyan-500/60", text: "fill-primary" },
  { x: 561, cx: 669, count: "724", label: "fine", rule: "chosen last: 5 in 100", box: "fill-surface-1 stroke-emerald-500/60", text: "fill-success" },
] as const;

const DROPS = [
  { bin: 2, at: 2 },
  { bin: 0, at: 14 },
  { bin: 2, at: 26 },
  { bin: 1, at: 38 },
  { bin: 2, at: 50 },
  { bin: 0, at: 62 },
] as const;

const FUNNEL_CSS = motionCss(12, [
  ...DROPS.map((d, i) => {
    const dx = BINS[d.bin].cx - 440;
    const a = d.at;
    return path(`hnr-d${i}`, [
      [a + 1, 0, 0, 1],
      [a + 5, 0, 20, 1],
      [a + 6, 0, 20, 0],
      [a + 9, 0, 86, 0],
      [a + 10, 0, 86, 1],
      [a + 14, 0, 106, 1],
      [a + 15, dx, 132, 0],
      [a + 16, dx, 146, 1],
      [a + 22, dx, 150, 0],
    ]);
  }),
]);

export function NightlyReadFunnelDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The night of January 2, 2027. Plain rules go first, the local model labels every part, and only some parts fit into the pack that Col. Smithers starts from."
      }
    >
      <EditorialFrame
        id="hnr-funnel"
        w={880}
        h={676}
        eyebrow="The Night Of January 2, 2027"
        chips={[{ label: "Real numbers", accent: "cyan" }]}
        footerRight="Most of it stays at home"
      >
        <MotionStyle css={FUNNEL_CSS} />

        <NodePanel x={60} y={62} w={760} h={56} accent="cyan" title="93 chats of scheduled jobs, cut into 943 parts" titleSize={19} />
        <FlowLine id="hnr-funnel" d="M440,118 L440,142" accent="cyan" width={2} />

        <NodePanel x={80} y={142} w={720} h={68} accent="violet" title="First: plain rules, no AI" titleSize={18} sub={["0 finds, 13 calls they could not follow (marked to look at)"]} subSize={14} />
        <FlowLine id="hnr-funnel" d="M440,210 L440,234" accent="cyan" width={2} />

        <rect x={90} y={234} width={700} height={152} rx={10} className="fill-surface-2/80 stroke-violet-500/60" strokeWidth="1.5" />
        <text x={440} y={261} textAnchor="middle" className="fill-foreground font-heading font-semibold" style={{ fontSize: 18 }}>
          Then: the local model gives each part a label
        </text>
        {BINS.map((b) => (
          <g key={b.label}>
            <rect x={b.x} y={274} width={216} height={102} rx={8} className={b.box} strokeWidth="1.5" />
            <text x={b.cx} y={308} textAnchor="middle" className={`font-heading font-bold ${b.text}`} style={{ fontSize: 28 }}>
              {b.count}
            </text>
            <text x={b.cx} y={334} textAnchor="middle" className="fill-foreground font-mono font-semibold" style={{ fontSize: 15 }}>
              {b.label}
            </text>
            <text x={b.cx} y={362} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 13 }}>
              {b.rule}
            </text>
          </g>
        ))}

        <FlowLine id="hnr-funnel" d="M211,386 L211,422" accent="amber" width={2} />
        <FlowLine id="hnr-funnel" d="M440,386 L440,422" accent="cyan" width={2} />
        <FlowLine id="hnr-funnel" d="M669,386 L669,422" accent="emerald" width={2} />

        <rect x={160} y={422} width={560} height={124} rx={10} className="fill-surface-2/80 stroke-amber-500" strokeWidth="2.5" />
        <text x={440} y={448} textAnchor="middle" className="fill-foreground font-heading font-semibold" style={{ fontSize: 18 }}>
          The pack is full at about 150,000 tokens
        </text>
        <rect x={176} y={462} width={256} height={70} rx={8} className="fill-surface-1 stroke-emerald-500/60" strokeWidth="1.5" />
        <text x={304} y={492} textAnchor="middle" className="fill-success font-heading font-bold" style={{ fontSize: 22 }}>
          at most 41
        </text>
        <text x={304} y={517} textAnchor="middle" className="fill-foreground font-mono" style={{ fontSize: 14 }}>
          chosen parts got in
        </text>
        <rect x={448} y={462} width={256} height={70} rx={8} className="fill-red-500/[0.08] stroke-red-500/70" strokeWidth="1.5" strokeDasharray="6 4" />
        <text x={576} y={492} textAnchor="middle" className="fill-destructive font-heading font-bold" style={{ fontSize: 22 }}>
          165
        </text>
        <text x={576} y={517} textAnchor="middle" className="fill-foreground font-mono" style={{ fontSize: 14 }}>
          chosen parts did not fit
        </text>

        <FlowLine id="hnr-funnel" d="M440,546 L440,564" accent="primary" width={2} />
        <NodePanel x={200} y={564} w={480} h={64} accent="primary" title="5:10 AM: Col. Smithers starts here" titleSize={18} sub={["one report, at most a phone screen"]} subSize={14} />

        {DROPS.map((_, i) => (
          <rect key={i} x={434} y={116} width={12} height={9} rx={2} className={`hnr-d${i} fill-cyan-400`} style={{ opacity: 0 }} />
        ))}
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* --------------------------------------------------------- home boundary */

const BOUNDARY_CSS = motionCss(9, [
  path("hnr-p1", [
    [4, 0, 0, 1],
    [16, 58, 0, 1],
    [30, 82, 0, 1],
    [42, 140, 0, 1],
    [48, 140, 0, 0],
  ]),
  path("hnr-k1", [
    [4, 0, 0, 1],
    [16, 58, 0, 1],
    [21, 66, 0, 0],
  ]),
  path("hnr-p2", [
    [50, 0, 0, 1],
    [62, 58, 0, 1],
    [76, 82, 0, 1],
    [88, 140, 0, 1],
    [94, 140, 0, 0],
  ]),
  path("hnr-k2", [
    [50, 0, 0, 1],
    [62, 58, 0, 1],
    [67, 66, 0, 0],
  ]),
]);

const HOME_STAYS = [
  { y: 100, title: "The full chats", sub: "of the scheduled jobs" },
  { y: 176, title: "The plain rules", sub: "code, no AI" },
  { y: 252, title: "The local model", sub: "labels the parts" },
] as const;

export function NightlyReadHomeBoundaryDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "What stays on the Mac and what leaves it. The pack goes to the hosted model, and so does any single scheduled-job chat or agent file that the Colonel opens, with keys taken out."
      }
    >
      <EditorialFrame
        id="hnr-boundary"
        w={880}
        h={544}
        eyebrow="What Leaves The House"
        chips={[{ label: "Keys taken out", accent: "amber" }]}
        footerRight="Private chats never cross"
      >
        <MotionStyle css={BOUNDARY_CSS} />

        <rect x={20} y={62} width={540} height={390} rx={12} className="fill-emerald-500/[0.05] stroke-emerald-500/50" strokeWidth="1.5" />
        <SectionLabel x={38} y={86} label="On the Mac" accent="emerald" fontSize={13} />
        <rect x={668} y={62} width={192} height={390} rx={12} className="fill-cyan-500/[0.05] stroke-cyan-500/50" strokeWidth="1.5" strokeDasharray="7 5" />
        <SectionLabel x={684} y={86} label="Outside" accent="cyan" fontSize={13} />

        {HOME_STAYS.map((s) => (
          <NodePanel key={s.title} x={36} y={s.y} w={224} h={66} accent="emerald" title={s.title} titleSize={16} sub={[s.sub]} subSize={13} />
        ))}

        <NodePanel x={284} y={100} w={256} h={90} accent="cyan" emphasis title="The pack" titleSize={18} sub={["where the Colonel starts"]} subSize={13} />
        <NodePanel x={284} y={206} w={256} h={112} accent="cyan" title="What he opens" titleSize={18} sub={["one scheduled-job chat", "or agent file, to", "settle a question"]} subSize={13} />

        <NodePanel x={36} y={350} w={246} h={86} accent="red" title="My private chats" titleSize={17} sub={["never opened,", "never cross"]} subSize={13} />
        <NodePanel x={294} y={350} w={246} h={86} accent="red" title="Key files" titleSize={17} sub={["closed to him,", "never cross"]} subSize={13} />

        <FlowLine id="hnr-boundary" d="M540,145 L580,145" accent="cyan" width={2} />
        <FlowLine id="hnr-boundary" d="M540,262 L580,262" accent="cyan" width={2} />
        <rect x={580} y={100} width={68} height={218} rx={10} className="fill-surface-2 stroke-amber-500" strokeWidth="2" />
        <text transform="translate(619 209) rotate(-90)" textAnchor="middle" className="fill-warning font-mono font-bold" style={{ fontSize: 14 }}>
          KEYS TAKEN OUT
        </text>
        <FlowLine id="hnr-boundary" d="M648,145 L684,145" accent="cyan" width={2} />
        <FlowLine id="hnr-boundary" d="M648,262 L684,262" accent="cyan" width={2} />

        <NodePanel x={684} y={100} w={160} h={218} accent="cyan" emphasis title="Col. Smithers" titleSize={17} sub={["runs on a", "hosted model", "(Claude)"]} subSize={13} />

        <NodePanel x={684} y={350} w={160} h={86} accent="muted" title="His limits" titleSize={16} sub={["no shell, no web,", "changes no file"]} subSize={12.5} />

        {[145, 262].map((y, i) => (
          <g key={y}>
            <g className={`hnr-p${i + 1}`} style={{ opacity: 0 }}>
              <rect x={532} y={y - 10} width={26} height={20} rx={3} className="fill-cyan-400" />
            </g>
            <g className={`hnr-k${i + 1}`} style={{ opacity: 0 }}>
              <circle cx={545} cy={y} r={5} className="fill-amber-500" />
            </g>
          </g>
        ))}

        <text x={440} y={484} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 13.5 }}>
          The key filter cannot know a password written without a hint.
        </text>
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ---------------------------------------------------------- alarm grades */

const GRADES = [
  { x: 20, cx: 153, accent: "muted", title: "Record", sub: ["written down and listed,", "nothing is sent"], at: 4 },
  { x: 307, cx: 440, accent: "amber", title: "Morning", sub: ["it can wait", "for the morning"], at: 30 },
  { x: 594, cx: 727, accent: "red", title: "Now", sub: ["a text to my phone,", "the agent is paused"], at: 56 },
] as const;

const GRADE_CSS = motionCss(12, [
  ...GRADES.map((g, i) => {
    const dx = g.cx - 440;
    const a = g.at;
    return path(`hnr-f${i}`, [
      [a, 0, 0, 1],
      [a + 5, 0, 38, 1],
      [a + 12, dx, 38, 1],
      [a + 17, dx, 70, 1],
      [a + 23, dx, 70, 0],
    ]);
  }),
  ...GRADES.map((g, i) => lit(`hnr-g${i}`, g.at + 17, 0.45)),
  lit("hnr-face", 82, 0.45),
]);

export function NightlyReadAlarmGradesDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Code decides how loud a find may be. Only the loudest grade texts my phone and pauses the agent, and only I can let a paused agent work again."
      }
    >
      <EditorialFrame
        id="hnr-grades"
        w={880}
        h={542}
        eyebrow="Who May Wake Me"
        chips={[{ label: "Set by code", accent: "violet" }]}
        footerRight="A model's word alone cannot text me"
      >
        <MotionStyle css={GRADE_CSS} />

        <NodePanel x={290} y={62} w={300} h={64} accent="violet" title="A find" titleSize={18} sub={["code decides how loud"]} subSize={14} />

        <path d="M440,126 L440,164" className="stroke-cyan-500" strokeWidth="2" fill="none" />
        <path d="M153,164 L727,164" className="stroke-cyan-500" strokeWidth="2" fill="none" />
        {GRADES.map((g) => (
          <FlowLine key={g.cx} id="hnr-grades" d={`M${g.cx},164 L${g.cx},198`} accent="cyan" width={2} />
        ))}
        <text x={153} y={152} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 13 }}>
          quieter
        </text>
        <text x={727} y={152} textAnchor="middle" className="fill-destructive font-mono font-semibold" style={{ fontSize: 13 }}>
          louder
        </text>

        {GRADES.map((g, i) => (
          <g key={g.title} className={`hnr-g${i}`}>
            <NodePanel x={g.x} y={198} w={266} h={112} accent={g.accent} emphasis={i === 2} title={g.title} titleSize={22} sub={[...g.sub]} subSize={14} />
          </g>
        ))}

        <FlowLine id="hnr-grades" d="M727,310 L727,346" accent="red" width={2} dashed arrow={false} />
        <rect x={594} y={346} width={266} height={132} rx={10} className="fill-red-500/[0.07] stroke-red-500/50" strokeWidth="1.5" />
        <text x={727} y={372} textAnchor="middle" className="fill-destructive font-heading font-semibold" style={{ fontSize: 16 }}>
          The limits on Now
        </text>
        {["only five kinds of find", "proof from code", "once per cause and day"].map((t, i) => (
          <text key={t} x={727} y={402 + i * 26} textAnchor="middle" className="fill-foreground font-mono" style={{ fontSize: 14 }}>
            {t}
          </text>
        ))}

        <rect x={20} y={330} width={553} height={62} rx={10} className="fill-amber-500/[0.08] stroke-amber-500" strokeWidth="1.5" strokeDasharray="7 5" />
        <text x={296} y={356} textAnchor="middle" className="fill-warning font-heading font-semibold" style={{ fontSize: 17 }}>
          Only the Colonel&apos;s word behind it?
        </text>
        <text x={296} y={379} textAnchor="middle" className="fill-foreground font-mono" style={{ fontSize: 14 }}>
          Then it never gets louder than Morning.
        </text>

        <g className="hnr-face">
          <NodePanel x={20} y={408} w={553} h={70} accent="emerald" title="Paused? Only I can undo it" titleSize={18} sub={["with Face ID"]} subSize={14} />
        </g>

        {GRADES.map((g, i) => (
          <circle key={g.title} cx={440} cy={126} r={7} className={`hnr-f${i} fill-cyan-400`} style={{ opacity: 0 }} />
        ))}
      </EditorialFrame>
    </DiagramLightbox>
  );
}
