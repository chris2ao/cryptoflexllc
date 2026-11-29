/**
 * "Outgrowing the Mac Mini" blog post diagrams, part one: the server, its
 * memory problem, the decision, and the hardware change. Editorial SVG,
 * themed to site colors, animated with CSS keyframes (see
 * diagrams-mac-studio-motion.tsx).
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
  MOTION_OK,
  MotionStyle,
  litFrames,
  growFrames,
  travelFrames,
} from "./diagrams-mac-studio-motion";

interface DiagramProps {
  caption?: string;
}

/** Baseline of a NodePanel title (same math NodePanel uses). */
function titleBaseline(y: number, h: number, titleSize: number): number {
  return y + (h - (titleSize + 6)) / 2 + titleSize;
}

/* ------------------------------------------------------------------ */
/* 1. One address, many jobs                                           */
/* ------------------------------------------------------------------ */

const ADDR_DEVICES = [
  "PC",
  "MacBook Pro",
  "TVs",
  "Phone (Telegram)",
  "DNS server",
] as const;

const ADDR_GROUPS = [
  { title: "Scheduled chores", detail: "11 timed jobs" },
  { title: "OpenClaw", detail: "agent gateway, Telegram bot" },
  { title: "Family site", detail: "biography site" },
  { title: "CryptoFlix", detail: "watchdog, web app, Jellyfin" },
  { title: "Shared memory", detail: "server, watchdog, proxy" },
  { title: "Plumbing", detail: "Syncthing, Ollama" },
] as const;

const ADDR_DEV_Y = (i: number) => 102 + i * 72;
const ADDR_GRP_Y = (i: number) => 88 + i * 64;

const ADDR_CSS = [
  ...ADDR_DEVICES.map((_, i) => travelFrames(`msm-a-in${i}`, 2 + i * 4, 32)),
  travelFrames("msm-a-hub", 24, 30),
  ...ADDR_GROUPS.map((_, i) => travelFrames(`msm-a-out${i}`, 34 + i * 6, 34)),
  `.msm-a-pulse { opacity: 0; }`,
  `${MOTION_OK} {`,
  ...ADDR_DEVICES.map(
    (_, i) => `.msm-a-in${i} { animation: msm-a-in${i} 12s linear infinite; }`
  ),
  `.msm-a-hub { animation: msm-a-hub 12s linear infinite; }`,
  ...ADDR_GROUPS.map(
    (_, i) => `.msm-a-out${i} { animation: msm-a-out${i} 12s linear infinite; }`
  ),
  `}`,
].join("\n");

function Pulse({ x, y, cls }: { x: number; y: number; cls: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={`msm-a-pulse ${cls}`}>
        <circle cx={0} cy={0} r={9} className="fill-cyan-500/20" />
        <circle cx={0} cy={0} r={4.5} className="fill-cyan-500" />
      </g>
    </g>
  );
}

/**
 * Every device in the house looks for the server at one address. The
 * address fans out to the six service groups the mini ran. Request
 * pulses run in from the devices and out to the groups.
 */
export function HomeServerOneAddressDiagram({ caption }: DiagramProps) {
  const hubY = 214;
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The PC, the MacBook Pro, the TVs, the phone and the DNS server all find the server at one address. Behind that address, the mini ran 21 background services and scheduled jobs in six groups."
      }
    >
      <EditorialFrame
        id="msm-addr"
        w={880}
        h={510}
        eyebrow="One Address, Twenty-One Jobs"
        chips={[
          { label: "21 jobs", accent: "primary" },
          { label: "1 address", accent: "amber" },
        ]}
        footerRight="Home server · as of 2026-11-27"
      >
        <MotionStyle css={ADDR_CSS} />
        <SectionLabel x={20} y={76} label="Devices in the house" accent="cyan" />
        <SectionLabel x={500} y={76} label="Six service groups" accent="primary" />

        {/* Devices */}
        {ADDR_DEVICES.map((d, i) => (
          <NodePanel
            key={d}
            x={20}
            y={ADDR_DEV_Y(i)}
            w={200}
            h={56}
            title={d}
            titleSize={17}
          />
        ))}

        {/* Devices -> address bus */}
        {ADDR_DEVICES.map((_, i) => (
          <FlowLine
            key={i}
            id="msm-addr"
            d={`M220,${ADDR_DEV_Y(i) + 28} L252,${ADDR_DEV_Y(i) + 28}`}
            accent="cyan"
            arrow={false}
          />
        ))}
        <path d="M252,130 L252,418" fill="none" className="stroke-cyan-500/50" strokeWidth="1.5" />
        <FlowLine id="msm-addr" d="M252,274 L280,274" accent="amber" width={2} />

        {/* The address */}
        <NodePanel
          x={282}
          y={hubY}
          w={160}
          h={120}
          accent="amber"
          emphasis
          title="Server address"
          sub={["one address", "for everything"]}
          titleSize={17}
          subSize={12.5}
        />
        <Chip x={325} y={hubY + 130} label="Mac mini" accent="muted" fontSize={11.5} />

        {/* Address -> groups bus */}
        <FlowLine id="msm-addr" d="M442,274 L466,274" accent="amber" arrow={false} width={2} />
        <path d="M466,114 L466,434" fill="none" className="stroke-amber-500/50" strokeWidth="1.5" />
        {ADDR_GROUPS.map((_, i) => (
          <FlowLine
            key={i}
            id="msm-addr"
            d={`M466,${ADDR_GRP_Y(i) + 26} L498,${ADDR_GRP_Y(i) + 26}`}
            accent="amber"
          />
        ))}

        {/* Service groups */}
        {ADDR_GROUPS.map((g, i) => (
          <NodePanel
            key={g.title}
            x={500}
            y={ADDR_GRP_Y(i)}
            w={360}
            h={52}
            align="left"
            title={g.title}
            titleSize={17}
          >
            <text
              x={500 + 360 - 14}
              y={titleBaseline(ADDR_GRP_Y(i), 52, 17)}
              textAnchor="end"
              className="fill-muted-foreground font-mono"
              style={{ fontSize: 12.5 }}
            >
              {g.detail}
            </text>
          </NodePanel>
        ))}

        {/* Request pulses */}
        {ADDR_DEVICES.map((_, i) => (
          <Pulse key={i} x={220} y={ADDR_DEV_Y(i) + 28} cls={`msm-a-in${i}`} />
        ))}
        <Pulse x={252} y={274} cls="msm-a-hub" />
        {ADDR_GROUPS.map((_, i) => (
          <Pulse key={i} x={466} y={ADDR_GRP_Y(i) + 26} cls={`msm-a-out${i}`} />
        ))}
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Forty gigabytes in a twenty-four gigabyte box                    */
/* ------------------------------------------------------------------ */

const MEM_SCALE = 17;
const MEM_X0 = 96;
const MEM_SEGMENTS = [
  { name: "wired", gb: 4.5, accent: "muted" },
  { name: "active", gb: 5.7, accent: "cyan" },
  { name: "inactive", gb: 5.6, accent: "primary" },
  { name: "compressed", gb: 17.2, accent: "amber" },
  { name: "swap", gb: 7.5, accent: "red" },
] as const satisfies readonly { name: string; gb: number; accent: DiagramAccent }[];

const MEM_STUDIO_ROWS = [
  { title: "Today's load", sub: "swap near zero", pct: 42, accent: "emerald" },
  { title: "With a 32B model", sub: "about 36 GB free", pct: 62, accent: "emerald" },
  { title: "With a 70B model", sub: "run when needed", pct: 86, accent: "amber" },
] as const satisfies readonly {
  title: string;
  sub: string;
  pct: number;
  accent: DiagramAccent;
}[];

const MEM_CSS = [
  ...MEM_SEGMENTS.map((_, i) => growFrames(`msm-m-g${i}`, 2 + i * 8)),
  ...MEM_SEGMENTS.map((_, i) => litFrames(`msm-m-t${i}`, 4 + i * 8, 0)),
  litFrames("msm-m-over", 40, 0),
  ...MEM_STUDIO_ROWS.map((_, i) => growFrames(`msm-m-s${i}`, 52 + i * 10)),
  ...MEM_STUDIO_ROWS.map((_, i) => litFrames(`msm-m-st${i}`, 56 + i * 10, 0)),
  `${MOTION_OK} {`,
  ...MEM_SEGMENTS.map(
    (_, i) =>
      `.msm-m-g${i} { transform-box: fill-box; transform-origin: 0% 50%; animation: msm-m-g${i} 15s ease-out infinite; }`
  ),
  ...MEM_SEGMENTS.map(
    (_, i) => `.msm-m-t${i} { animation: msm-m-t${i} 15s ease-out infinite; }`
  ),
  `.msm-m-over { animation: msm-m-over 15s ease-out infinite; }`,
  ...MEM_STUDIO_ROWS.map(
    (_, i) =>
      `.msm-m-s${i} { transform-box: fill-box; transform-origin: 0% 50%; animation: msm-m-s${i} 15s ease-out infinite; }`
  ),
  ...MEM_STUDIO_ROWS.map(
    (_, i) => `.msm-m-st${i} { animation: msm-m-st${i} 15s ease-out infinite; }`
  ),
  `}`,
].join("\n");

/**
 * The mini's measured demand (about 40.5 GB) stacked into a 24 GB
 * outline and spilling past it into compression and swap, then the same
 * load as a share of the Studio's 96 GB.
 */
export function MemoryOverflowDiagram({ caption }: DiagramProps) {
  const boxRight = MEM_X0 + 24 * MEM_SCALE;
  const segs = MEM_SEGMENTS.map((s, i) => {
    const w = s.gb * MEM_SCALE;
    const x =
      MEM_X0 +
      MEM_SEGMENTS.slice(0, i).reduce((sum, p) => sum + p.gb * MEM_SCALE, 0);
    // Keep labels clear of the dashed 24 GB line that cuts one segment.
    const crosses = x < boxRight && x + w > boxRight;
    const labelX = crosses ? (boxRight + x + w) / 2 : x + w / 2;
    return { ...s, x, w, labelX };
  });
  const barRight = MEM_X0 + MEM_SEGMENTS.reduce((sum, p) => sum + p.gb * MEM_SCALE, 0);
  const trackX = 200;
  const trackW = 640;
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Measured on the mini on 2026-10-13: about 40.5 GB of demand in 24 GB of RAM, made up by compressing memory and swapping to the SSD. The same load on the Studio's 96 GB is 42%. Adding a 32B model makes it 62%, and a 70B model 86%, from the guide's own calculation."
      }
    >
      <EditorialFrame
        id="msm-mem"
        w={880}
        h={500}
        eyebrow="Forty Gigabytes in a Twenty-Four Gigabyte Box"
        chips={[
          { label: "~40.5 GB demand", accent: "red" },
          { label: "24 GB RAM", accent: "muted" },
        ]}
        footerRight="Mac mini measured 2026-10-13"
      >
        <MotionStyle css={MEM_CSS} />

        {/* The 24 GB box */}
        <g transform="translate(0 -22)">
        <text
          x={MEM_X0}
          y={108}
          className="fill-foreground font-mono font-semibold"
          style={{ fontSize: 13 }}
        >
          24 GB of RAM
        </text>
        <rect
          x={MEM_X0 - 6}
          y={114}
          width={boxRight - MEM_X0 + 6}
          height={84}
          rx={10}
          className="stroke-foreground/50"
          strokeWidth="1.5"
          strokeDasharray="6 4"
          fill="none"
        />

        {/* Stacked demand bar */}
        {segs.map((s, i) => {
          const a = DIAGRAM_ACCENTS[s.accent];
          return (
            <g key={s.name}>
              <rect
                x={s.x}
                y={126}
                width={s.w}
                height={60}
                className={`msm-m-g${i} ${a.softFill} ${a.stroke}`}
                strokeWidth="1.25"
              />
              <g className={`msm-m-t${i}`}>
                <text
                  x={s.labelX}
                  y={152}
                  textAnchor="middle"
                  className="fill-muted-foreground font-mono"
                  style={{ fontSize: 12.5 }}
                >
                  {s.name}
                </text>
                <text
                  x={s.labelX}
                  y={173}
                  textAnchor="middle"
                  className={`${a.text} font-mono font-bold`}
                  style={{ fontSize: 14 }}
                >
                  {s.gb} GB
                </text>
              </g>
            </g>
          );
        })}

        {/* Below the bar: swap stat left, overflow bracket right */}
        <text
          x={MEM_X0 - 6}
          y={226}
          className="fill-muted-foreground font-mono"
          style={{ fontSize: 12.5 }}
        >
          143 GB written to swap in 9.5 days
        </text>
        <g className="msm-m-over">
          <path
            d={`M${boxRight},204 L${boxRight},212 L${barRight},212 L${barRight},204`}
            fill="none"
            className="stroke-red-500/60"
            strokeWidth="1.5"
          />
          <text
            x={(boxRight + barRight) / 2}
            y={232}
            textAnchor="middle"
            className="fill-destructive font-mono font-semibold"
            style={{ fontSize: 12.5 }}
          >
            spills into compression and swap
          </text>
        </g>

        </g>

        {/* Studio rows */}
        <SectionLabel x={20} y={282} label="Mac Studio: the same load in 96 GB" accent="emerald" />
        {MEM_STUDIO_ROWS.map((r, i) => {
          const y = 300 + i * 52;
          const a = DIAGRAM_ACCENTS[r.accent];
          const fillW = (trackW * r.pct) / 100;
          return (
            <g key={r.title}>
              <text
                x={20}
                y={y + 19}
                className="fill-foreground font-heading font-semibold"
                style={{ fontSize: 16 }}
              >
                {r.title}
              </text>
              <text
                x={20}
                y={y + 37}
                className="fill-muted-foreground font-mono"
                style={{ fontSize: 12.5 }}
              >
                {r.sub}
              </text>
              <rect
                x={trackX}
                y={y}
                width={trackW}
                height={44}
                rx={8}
                className="fill-foreground/[0.03] stroke-foreground/25"
                strokeWidth="1.25"
              />
              <rect
                x={trackX}
                y={y}
                width={fillW}
                height={44}
                rx={8}
                className={`msm-m-s${i} ${a.softFill} ${a.stroke}`}
                strokeWidth="1.5"
              />
              <g className={`msm-m-st${i}`}>
                <text
                  x={trackX + fillW - 14}
                  y={y + 29}
                  textAnchor="end"
                  className={`${a.text} font-heading font-bold`}
                  style={{ fontSize: 19 }}
                >
                  {r.pct}%
                </text>
              </g>
            </g>
          );
        })}
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 3. The research said one thing, I did another                       */
/* ------------------------------------------------------------------ */

const DECIDE_ROWS = [
  {
    left: { title: "M5 Max, 64 GB, 1 TB", sub: "what the research recommended" },
    right: { title: "M5 Ultra, 96 GB, 2 TB", sub: "36-month Apple Upgrade lease" },
    tag: "bigger",
  },
  {
    left: { title: "Clean setup, scripted copy", sub: "skip Migration Assistant" },
    right: { title: "Migration Assistant", sub: "full replacement: apps, keychain, files" },
    tag: "flipped",
  },
  {
    left: { title: "The worry: duplicates", sub: "every migrated job starts twice" },
    right: { title: "Park the services first", sub: "they arrive switched off" },
    tag: "fixed",
  },
] as const;

const DECIDE_OPTIONS = [
  {
    title: "Migration Assistant",
    sub: ["Used on", "clone night"],
    accent: "emerald",
    emphasis: true,
  },
  {
    title: "Clean setup + copy",
    sub: ["Used only for", "cutover data"],
    accent: "amber",
    emphasis: false,
  },
  {
    title: "Time Machine",
    sub: ["Not used:", "no backup existed"],
    accent: "muted",
    emphasis: false,
  },
  {
    title: "Carbon Copy Cloner",
    sub: ["Not used: its", "maker prefers", "Migration Assistant"],
    accent: "muted",
    emphasis: false,
  },
  {
    title: "Target Disk Mode",
    sub: ["Not possible", "on Apple silicon"],
    accent: "muted",
    emphasis: false,
  },
] as const satisfies readonly {
  title: string;
  sub: readonly string[];
  accent: DiagramAccent;
  emphasis: boolean;
}[];

const DECIDE_CSS = [
  ...DECIDE_ROWS.map((_, i) => litFrames(`msm-d-r${i}`, 4 + i * 18, 0.25)),
  litFrames("msm-d-opt", 62, 0.25),
  `${MOTION_OK} {`,
  ...DECIDE_ROWS.map(
    (_, i) => `.msm-d-r${i} { animation: msm-d-r${i} 15s ease-in-out infinite; }`
  ),
  `.msm-d-opt { animation: msm-d-opt 15s ease-in-out infinite; }`,
  `}`,
].join("\n");

/**
 * The research recommended a smaller Mac and a clean setup. The owner
 * leased a bigger Mac and chose a full replacement, and parked the
 * services to remove the one risk the research found. Below, the five
 * migration options the guide weighed, each with its verdict.
 */
export function ResearchVersusDecisionDiagram({ caption }: DiagramProps) {
  const lx = 24;
  const rx = 496;
  const pw = 360;
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The October 12 research recommended an M5 Max with 64 GB and a clean setup. The next day I leased an M5 Ultra with 96 GB and chose a full Migration Assistant replacement, parking the services first so the clone arrives switched off. The row below shows the five options the guide weighed."
      }
    >
      <EditorialFrame
        id="msm-decide"
        w={880}
        h={502}
        eyebrow="The Research Changed Its Mind"
        chips={[
          { label: "Oct 12 to Oct 13", accent: "primary" },
          { label: "5 options", accent: "amber" },
        ]}
        footerRight="Recommendation vs decision"
      >
        <MotionStyle css={DECIDE_CSS} />
        <SectionLabel x={lx} y={84} label="Oct 12: the research said" accent="muted" />
        <SectionLabel x={rx} y={84} label="Oct 13: what I did" accent="emerald" />

        {DECIDE_ROWS.map((r, i) => {
          const y = 100 + i * 76;
          const chipW = r.tag.length * 11 * 0.62 + 18;
          const chipX = (lx + pw + rx) / 2 - chipW / 2;
          return (
            <g key={r.tag} className={`msm-d-r${i}`}>
              <NodePanel
                x={lx}
                y={y}
                w={pw}
                h={64}
                accent="muted"
                align="left"
                title={r.left.title}
                sub={[r.left.sub]}
                titleSize={17}
                subSize={12.5}
              />
              <FlowLine
                id="msm-decide"
                d={`M${lx + pw},${y + 32} L${chipX - 5},${y + 32}`}
                accent="amber"
                arrow={false}
              />
              <Chip x={chipX} y={y + 32 - 11} label={r.tag} accent="amber" filled fontSize={11} />
              <FlowLine
                id="msm-decide"
                d={`M${chipX + chipW + 5},${y + 32} L${rx - 2},${y + 32}`}
                accent="amber"
              />
              <NodePanel
                x={rx}
                y={y}
                w={pw}
                h={64}
                accent="emerald"
                emphasis={i === 1}
                align="left"
                title={r.right.title}
                sub={[r.right.sub]}
                titleSize={17}
                subSize={12.5}
              />
            </g>
          );
        })}

        <SectionLabel x={lx} y={350} label="Options the guide weighed" accent="primary" />
        <g className="msm-d-opt">
          {DECIDE_OPTIONS.map((o, i) => (
            <NodePanel
              key={o.title}
              x={lx + i * 169}
              y={364}
              w={156}
              h={94}
              accent={o.accent}
              emphasis={o.emphasis}
              variant={o.accent === "muted" ? "dashed" : "solid"}
              title={o.title}
              sub={[...o.sub]}
              titleSize={14}
              subSize={12}
            />
          ))}
        </g>
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Spec multipliers                                                 */
/* ------------------------------------------------------------------ */

const SPEC_UNIT = 60;
const SPEC_ROWS = [
  { label: "Memory bandwidth", oldV: "120 GB/s", newV: "1.2 TB/s", mult: 10, shown: "10x", accent: "primary" },
  { label: "Ethernet", oldV: "1 Gb", newV: "10 Gb", mult: 10, shown: "10x", accent: "primary" },
  { label: "Internal SSD", oldV: "256 GB", newV: "2 TB", mult: 8, shown: "8x", accent: "primary" },
  { label: "GPU", oldV: "10 cores", newV: "64 cores", mult: 6.4, shown: "6.4x", accent: "primary" },
  { label: "Unified memory", oldV: "24 GB", newV: "96 GB", mult: 4, shown: "4x", accent: "amber" },
  { label: "CPU", oldV: "10 cores", newV: "30 cores", mult: 3, shown: "3x", accent: "primary" },
] as const satisfies readonly {
  label: string;
  oldV: string;
  newV: string;
  mult: number;
  shown: string;
  accent: DiagramAccent;
}[];

const SPEC_CSS = [
  ...SPEC_ROWS.map((_, i) => growFrames(`msm-s-g${i}`, 3 + i * 9)),
  ...SPEC_ROWS.map((_, i) => litFrames(`msm-s-t${i}`, 6 + i * 9, 0)),
  `${MOTION_OK} {`,
  ...SPEC_ROWS.map(
    (_, i) =>
      `.msm-s-g${i} { transform-box: fill-box; transform-origin: 0% 50%; animation: msm-s-g${i} 14s ease-out infinite; }`
  ),
  ...SPEC_ROWS.map(
    (_, i) => `.msm-s-t${i} { animation: msm-s-t${i} 14s ease-out infinite; }`
  ),
  `}`,
].join("\n");

/**
 * Six resources, each drawn as the mini's value (short bar) under the
 * Studio's value (long bar), with the multiplier at the end of the bar.
 * Memory is amber because it was the resource the mini ran out of.
 */
export function StudioSpecMultipliersDiagram({ caption }: DiagramProps) {
  const x0 = 200;
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Apple's tech-spec numbers for the Mac mini (M4) and the Mac Studio (M5 Ultra). Every resource the mini ran short on grows by 3x to 10x. Memory, the one it ran out of, is highlighted."
      }
    >
      <EditorialFrame
        id="msm-spec"
        w={880}
        h={510}
        eyebrow="What the Studio Changes"
        chips={[
          { label: "M4 to M5 Ultra", accent: "primary" },
          { label: "3x to 10x", accent: "emerald" },
        ]}
        footerRight="Apple tech-spec pages"
      >
        <MotionStyle css={SPEC_CSS} />

        {/* Legend */}
        <rect x={x0} y={70} width={14} height={14} className="fill-foreground/10 stroke-foreground/40" strokeWidth="1.25" />
        <text x={x0 + 22} y={82} className="fill-muted-foreground font-mono" style={{ fontSize: 13 }}>
          Mac mini (M4)
        </text>
        <rect x={x0 + 170} y={70} width={14} height={14} className="fill-primary/10 stroke-primary" strokeWidth="1.25" />
        <text x={x0 + 192} y={82} className="fill-primary font-mono font-semibold" style={{ fontSize: 13 }}>
          Mac Studio (M5 Ultra)
        </text>

        {SPEC_ROWS.map((r, i) => {
          const y = 104 + i * 62;
          const a = DIAGRAM_ACCENTS[r.accent];
          const newW = r.mult * SPEC_UNIT;
          return (
            <g key={r.label}>
              <text
                x={24}
                y={y + 33}
                className="fill-foreground font-heading font-semibold"
                style={{ fontSize: 16 }}
              >
                {r.label}
              </text>
              <rect
                x={x0}
                y={y + 4}
                width={SPEC_UNIT}
                height={14}
                rx={3}
                className="fill-foreground/10 stroke-foreground/40"
                strokeWidth="1.25"
              />
              <text
                x={x0 + SPEC_UNIT + 10}
                y={y + 16}
                className="fill-muted-foreground font-mono"
                style={{ fontSize: 12.5 }}
              >
                {r.oldV}
              </text>
              <rect
                x={x0}
                y={y + 24}
                width={newW}
                height={30}
                rx={4}
                className={`msm-s-g${i} ${a.softFill} ${a.stroke}`}
                strokeWidth={r.accent === "amber" ? 2 : 1.5}
              />
              <g className={`msm-s-t${i}`}>
                <text
                  x={x0 + 12}
                  y={y + 44}
                  className={`${a.text} font-mono font-bold`}
                  style={{ fontSize: 14 }}
                >
                  {r.newV}
                </text>
                <text
                  x={x0 + newW + 12}
                  y={y + 46}
                  className={`${a.text} font-heading font-bold`}
                  style={{ fontSize: 21 }}
                >
                  {r.shown}
                </text>
              </g>
            </g>
          );
        })}
      </EditorialFrame>
    </DiagramLightbox>
  );
}
