/**
 * Hermes Deployment Part 2 diagrams, structure half: the Night Shift as
 * built (the Studio as a building), the series timeline and the sandbox
 * options behind D31. Editorial SVG, themed to site colors, animated with
 * CSS keyframes (see diagram-hermes-deployment-motion.tsx). Base styles
 * are the finished diagram; motion only runs when the reader allows it.
 */

import { DiagramLightbox } from "./diagram-lightbox";
import {
  EditorialFrame,
  NodePanel,
  FlowLine,
  Chip,
  SectionLabel,
  monoWidth,
} from "./diagram-editorial";
import {
  MotionStyle,
  Pulse,
  lit,
  travel,
  motionCss,
} from "./diagram-hermes-deployment-motion";

interface DiagramProps {
  caption?: string;
}

/** A chip centered on `cx`. */
function CenterChip({
  cx,
  y,
  label,
  accent,
  fontSize = 11,
}: {
  cx: number;
  y: number;
  label: string;
  accent: "primary" | "cyan" | "emerald" | "amber" | "red" | "violet" | "muted";
  fontSize?: number;
}) {
  const w = monoWidth(label, fontSize) + 18;
  return <Chip x={cx - w / 2} y={y} label={label} accent={accent} filled fontSize={fontSize} />;
}

/* ------------------------------------------------------------------ */
/* 1. The Night Shift, as built                                        */
/* ------------------------------------------------------------------ */

const BUILD_ROOMS = [
  {
    title: "Dave",
    sub: ["developer, profile dev", "local model, opens PRs"],
    chip: "SANDBOX VM",
    chipAccent: "amber",
  },
  {
    title: "Sgt Johnson",
    sub: ["manager, profile pm", "reviews PRs via the gate"],
    chip: "NO SHELL",
    chipAccent: "emerald",
  },
  {
    title: "Betty",
    sub: ["assistant, profile pa", "Claude API key, mail later"],
    chip: "NO SHELL",
    chipAccent: "emerald",
  },
] as const;

const BUILD_COL_X = [44, 320, 596] as const;

const BUILD_ANIMS = [
  lit("hd2b-a", 6, 0.35),
  lit("hd2b-b", 14, 0.35),
  lit("hd2b-c", 22, 0.35),
  lit("hd2b-g", 0, 0.6),
  travel("hd2b-up", 3, 0, -300),
  travel("hd2b-m", 30, 0, 36),
  travel("hd2b-n", 36, 0, 36),
];
const BUILD_CSS = motionCss(16, BUILD_ANIMS);

/**
 * The Studio as a building: agent rooms upstairs, the model server and the
 * gate on the middle floor, root-owned files in the basement, and
 * agent-watch walking the floors every five minutes.
 */
export function HermesNightShiftBuildingDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The Night Shift as built on the Studio. Three agents upstairs, the model server and the merge gate on the middle floor, root-owned code and rules in the basement, and agent-watch sweeping every floor each five minutes."
      }
    >
      <EditorialFrame
        id="hd2-build"
        w={880}
        h={650}
        eyebrow="The Night Shift, as Built"
        chips={[
          { label: "M5 Ultra", accent: "primary" },
          { label: "96 GB", accent: "muted" },
        ]}
        footerRight="One Mac Studio · three agents"
      >
        <MotionStyle css={BUILD_CSS} />

        {/* The building */}
        <rect
          x={14}
          y={54}
          width={852}
          height={552}
          rx={14}
          className="stroke-foreground/25"
          strokeWidth="1.5"
          strokeDasharray="7 5"
          fill="none"
        />

        {/* Night guard rail */}
        <path d="M28,538 L28,100" fill="none" className="stroke-primary/30" strokeWidth="1.5" strokeDasharray="3 5" />
        {[166, 326, 461].map((y) => (
          <FlowLine key={y} id="hd2-build" d={`M28,${y} L40,${y}`} accent="primary" />
        ))}
        <Pulse x={28} y={538} cls="hd2b-up" accent="primary" />

        {/* Upstairs: the agent rooms */}
        <g className="hd2b-a">
          <SectionLabel x={44} y={84} label="Upstairs" accent="cyan" />
          {BUILD_ROOMS.map((r, i) => (
            <g key={r.title}>
              <NodePanel
                x={BUILD_COL_X[i]}
                y={96}
                w={240}
                h={140}
                accent="cyan"
                emphasis={i === 0}
                title={r.title}
                sub={[...r.sub]}
                titleSize={18}
                subSize={12.5}
              />
              <CenterChip cx={BUILD_COL_X[i] + 120} y={206} label={r.chip} accent={r.chipAccent} />
            </g>
          ))}
        </g>

        {/* Arrows between floors */}
        <FlowLine id="hd2-build" d="M244,236 L244,282" accent="violet" width={2} />
        <Pulse x={244} y={236} cls="hd2b-m" accent="violet" />
        <text x={254} y={264} className="fill-muted-foreground font-mono" style={{ fontSize: 12 }}>
          model calls
        </text>
        <FlowLine id="hd2-build" d="M520,236 L520,282" accent="amber" width={2} />
        <Pulse x={520} y={236} cls="hd2b-n" accent="amber" />
        <text x={530} y={264} className="fill-muted-foreground font-mono" style={{ fontSize: 12 }}>
          MCP tools
        </text>

        {/* Middle floor */}
        <g className="hd2b-b">
          <SectionLabel x={44} y={266} label="Middle floor" accent="violet" />
          <NodePanel
            x={44}
            y={284}
            w={240}
            h={100}
            accent="violet"
            title="Model server room"
            sub={["Splash 1.8.1, heretic-q5", "port 8090, hermes-llm"]}
            titleSize={17}
            subSize={12.5}
          />
          <NodePanel
            x={320}
            y={284}
            w={240}
            h={100}
            accent="amber"
            emphasis
            title="Gate office"
            sub={["merge gate, port 8770", "no approve tool"]}
            titleSize={17}
            subSize={12.5}
          />
          <NodePanel
            x={596}
            y={284}
            w={240}
            h={100}
            accent="muted"
            title="Loopback guard"
            sub={["pf anchor: agents reach", "only their own ports"]}
            titleSize={17}
            subSize={12.5}
          />
        </g>

        {/* Basement */}
        <g className="hd2b-c">
          <SectionLabel x={44} y={414} label="Basement, root owned" accent="emerald" />
          <NodePanel
            x={44}
            y={428}
            w={240}
            h={66}
            accent="emerald"
            title="/opt/hermeshq"
            sub={["Hermes 1.0.3, one commit"]}
            titleSize={17}
            subSize={12.5}
          />
          <NodePanel
            x={320}
            y={428}
            w={240}
            h={66}
            accent="emerald"
            title="Managed config"
            sub={["config set is refused"]}
            titleSize={17}
            subSize={12.5}
          />
          <NodePanel
            x={596}
            y={428}
            w={240}
            h={66}
            accent="emerald"
            title="SOUL.md files"
            sub={["immutable, chflags uchg"]}
            titleSize={17}
            subSize={12.5}
          />
        </g>

        {/* The night guard */}
        <g className="hd2b-g">
          <NodePanel
            x={44}
            y={516}
            w={792}
            h={78}
            accent="primary"
            emphasis
            align="left"
            title="agent-watch, the night guard"
            sub={[
              "root, every 5 minutes: SOUL.md hashes, scripts folders, hosts, launchd",
              "jobs, model health, backup age, gate log, allowances. Texts the owner.",
            ]}
            titleSize={17}
            subSize={12.5}
          />
          <CenterChip cx={744} y={526} label="EVERY 5 MIN" accent="primary" />
        </g>
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Series timeline                                                  */
/* ------------------------------------------------------------------ */

const TL_DAYS = [
  {
    x: 140,
    title: "13 DEC",
    sub: ["Hermes 1.0.3 re-pin", "D28 to D31, model pick", "Part 1 ends here"],
    above: true,
    part: 2,
  },
  {
    x: 260,
    title: "14 DEC",
    sub: ["Claude builds the kit", "about 200 files, 36 checks", "owner installs 1.4 to 1.10"],
    above: false,
    part: 2,
  },
  {
    x: 380,
    title: "15 DEC",
    sub: ["bake-off done, heretic-q5", "first denial run: 15 of 18", "backups and VM ports fixed"],
    above: true,
    part: 2,
  },
  {
    x: 500,
    title: "16 DEC",
    sub: ["one-line scripts begin", "Phase 1 gate: 18 of 18", "owner starts the sign-ups"],
    above: false,
    part: 2,
  },
  {
    x: 620,
    title: "17 DEC",
    sub: ["rounds 6 and 7, first PRs", "Sgt merges PR #2", "Part 3 picks up here"],
    above: true,
    part: 3,
  },
  {
    x: 740,
    title: "18 DEC",
    sub: ["Sgt on ChatGPT Plus", "pr_close built and reviewed", "Part 4 picks up here"],
    above: false,
    part: 4,
  },
] as const;

const TL_BAR = [
  { x: 30, w: 110, label: "PART 1", cx: 96, hot: false },
  { x: 140, w: 360, label: "PART 2", cx: 320, hot: true },
  { x: 500, w: 120, label: "PART 3", cx: 560, hot: false },
  { x: 620, w: 120, label: "PART 4", cx: 680, hot: false },
] as const;

const TL_ANIMS = [
  ...TL_DAYS.map((_, i) => lit(`hd2t-d${i}`, 4 + i * 8, 0.3)),
  travel("hd2t-run", 2, 600),
];
const TL_CSS = motionCss(18, TL_ANIMS);

/**
 * Thirteen days in six cards. The axis is compressed before 13 Dec (the
 * first plan was written a week earlier) and runs one card per day after,
 * with the four posts of the series laid on top as a bar.
 */
export function HermesSeriesTimelineDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The series on one axis. The first plan dates from 6 December; this part runs from the evening of 13 December to the Phase 1 gate on 16 December. Parts 3 and 4 pick up from there."
      }
    >
      <EditorialFrame
        id="hd2-tl"
        w={880}
        h={430}
        eyebrow="Thirteen Days, Four Posts"
        chips={[
          { label: "6 to 18 Dec", accent: "primary" },
          { label: "this part: 13 to 16", accent: "cyan" },
        ]}
        footerRight="2026 · axis compressed before 13 Dec"
      >
        <MotionStyle css={TL_CSS} />

        {/* Part bar */}
        {TL_BAR.map((b) => (
          <g key={b.label}>
            <rect
              x={b.x}
              y={220}
              width={b.w}
              height={24}
              rx={4}
              className={
                b.hot
                  ? "fill-primary/20 stroke-primary"
                  : "fill-foreground/5 stroke-foreground/25"
              }
              strokeWidth={b.hot ? 2 : 1}
            />
            <text
              x={b.cx}
              y={236}
              textAnchor="middle"
              className={`${b.hot ? "fill-primary" : "fill-muted-foreground"} font-heading font-bold`}
              style={{ fontSize: 12, letterSpacing: "0.14em" }}
            >
              {b.label}
            </text>
          </g>
        ))}
        <Pulse x={140} y={232} cls="hd2t-run" accent="cyan" />

        {/* 6 Dec, compressed */}
        <text x={30} y={208} className="fill-muted-foreground font-mono" style={{ fontSize: 11.5 }}>
          not to scale
        </text>
        <path d="M44,244 L44,304" fill="none" className="stroke-foreground/25" strokeWidth="1.5" />
        <circle cx={44} cy={232} r={5} className="fill-muted-foreground" />
        <NodePanel
          x={20}
          y={304}
          w={116}
          h={74}
          title="6 DEC"
          sub={["repo + plan", "D1 to D12"]}
          titleSize={15}
          subSize={12}
        />

        {/* Day cards */}
        {TL_DAYS.map((d, i) => {
          const hot = d.part === 2;
          const top = d.above ? 82 : 304;
          return (
            <g key={d.title} className={`hd2t-d${i}`}>
              <path
                d={d.above ? `M${d.x},${top + 82} L${d.x},232` : `M${d.x},232 L${d.x},${top}`}
                fill="none"
                className={hot ? "stroke-primary/60" : "stroke-foreground/25"}
                strokeWidth="1.5"
              />
              <circle
                cx={d.x}
                cy={232}
                r={6}
                className={hot ? "fill-primary" : "fill-muted-foreground"}
              />
              <NodePanel
                x={d.x - 114}
                y={top}
                w={228}
                h={82}
                accent={hot ? "primary" : "muted"}
                emphasis={hot}
                title={d.title}
                sub={[...d.sub]}
                titleSize={16}
                subSize={12}
              />
            </g>
          );
        })}
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Sandbox options                                                  */
/* ------------------------------------------------------------------ */

const SAND_ROWS = [
  {
    letter: "A",
    title: "Three sandbox VMs",
    sub: "one per agent",
    verdict: "Replaced",
    vAccent: "muted",
    why: ["up to 16 GB held", "replaced by option B"],
    bar: "three",
  },
  {
    letter: "B",
    title: "One VM, for Dave only",
    sub: "Sgt and Betty get no shell",
    verdict: "Chosen, D31",
    vAccent: "emerald",
    why: ["terminal, file and code_execution", "toolsets switched off for them"],
    bar: "one",
  },
  {
    letter: "C",
    title: "Shells on the Mac",
    sub: "for all three agents",
    verdict: "Rejected",
    vAccent: "red",
    why: ["each shell can read its own", "agent's keys"],
    bar: "none",
  },
  {
    letter: "D",
    title: "One VM shared by all three",
    sub: "one Docker socket for everyone",
    verdict: "Rejected",
    vAccent: "red",
    why: ["whoever reaches the socket", "controls every agent's containers"],
    bar: "unsized",
  },
  {
    letter: "E",
    title: "Apple's container tool",
    sub: "instead of Colima VMs",
    verdict: "Not now",
    vAccent: "amber",
    why: ["Hermes has no backend", "for it yet"],
    bar: "unsized",
  },
] as const;

const SAND_ANIMS = SAND_ROWS.map((_, i) => lit(`hd2s-r${i}`, 4 + i * 8, 0.3));
const SAND_CSS = motionCss(18, SAND_ANIMS);
const SAND_Y = (i: number) => 92 + i * 76;
const GB = 11.5;

/**
 * Five ways to give three agents a sandbox. Memory is drawn only where the
 * research note gives a figure; the verdict and the reason come from the
 * note and from D31.
 */
export function HermesSandboxOptionsDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Five options for sandboxing three agents, with the memory each would hold and the verdict. Option B won on a simple idea: a shell is the thing to contain, so an agent without one needs no sandbox."
      }
    >
      <EditorialFrame
        id="hd2-sand"
        w={880}
        h={510}
        eyebrow="Sandbox Options, D31"
        chips={[
          { label: "5 options", accent: "primary" },
          { label: "B chosen", accent: "emerald" },
        ]}
        footerRight="Memory held · verdict · reason"
      >
        <MotionStyle css={SAND_CSS} />

        <text x={344} y={80} className="fill-muted-foreground font-mono uppercase" style={{ fontSize: 11.5, letterSpacing: "0.12em" }}>
          Memory held
        </text>
        <text x={556} y={80} className="fill-muted-foreground font-mono uppercase" style={{ fontSize: 11.5, letterSpacing: "0.12em" }}>
          Verdict and reason
        </text>

        {SAND_ROWS.map((r, i) => {
          const y = SAND_Y(i);
          const chosen = r.verdict.startsWith("Chosen");
          return (
            <g key={r.letter} className={`hd2s-r${i}`}>
              <NodePanel
                x={20}
                y={y}
                w={300}
                h={66}
                accent={chosen ? "emerald" : "muted"}
                emphasis={chosen}
                align="left"
                title={`${r.letter}.  ${r.title}`}
                sub={[r.sub]}
                titleSize={16.5}
                subSize={12.5}
              />

              {/* Memory bar */}
              {r.bar === "three" && (
                <g>
                  <rect x={340} y={y + 12} width={8 * GB} height={24} rx={4} className="fill-cyan-500/25 stroke-cyan-500/60" strokeWidth="1.25" />
                  <rect x={340 + 8 * GB + 4} y={y + 12} width={4 * GB} height={24} rx={4} className="fill-cyan-500/25 stroke-cyan-500/60" strokeWidth="1.25" />
                  <rect x={340 + 12 * GB + 8} y={y + 12} width={4 * GB} height={24} rx={4} className="fill-cyan-500/25 stroke-cyan-500/60" strokeWidth="1.25" />
                  <text x={340 + 4 * GB} y={y + 29} textAnchor="middle" className="fill-foreground font-mono" style={{ fontSize: 12 }}>8</text>
                  <text x={340 + 10 * GB + 4} y={y + 29} textAnchor="middle" className="fill-foreground font-mono" style={{ fontSize: 12 }}>4</text>
                  <text x={340 + 14 * GB + 8} y={y + 29} textAnchor="middle" className="fill-foreground font-mono" style={{ fontSize: 12 }}>4</text>
                  <text x={340} y={y + 58} className="fill-muted-foreground font-mono" style={{ fontSize: 12 }}>up to 16 GB</text>
                </g>
              )}
              {r.bar === "one" && (
                <g>
                  <rect x={340} y={y + 12} width={8 * GB} height={24} rx={4} className="fill-emerald-500/30 stroke-emerald-500" strokeWidth="1.5" />
                  <text x={340 + 4 * GB} y={y + 29} textAnchor="middle" className="fill-foreground font-mono" style={{ fontSize: 12 }}>8</text>
                  <text x={340} y={y + 58} className="fill-success font-mono" style={{ fontSize: 12 }}>up to 8 GB</text>
                </g>
              )}
              {r.bar === "none" && (
                <g>
                  <rect x={340} y={y + 12} width={6} height={24} rx={2} className="fill-foreground/30" />
                  <text x={340} y={y + 58} className="fill-muted-foreground font-mono" style={{ fontSize: 12 }}>none, no VM</text>
                </g>
              )}
              {r.bar === "unsized" && (
                <g>
                  <rect x={340} y={y + 12} width={150} height={24} rx={4} className="fill-foreground/[0.03] stroke-foreground/25" strokeWidth="1.25" strokeDasharray="5 4" />
                  <text x={340} y={y + 58} className="fill-muted-foreground font-mono" style={{ fontSize: 12 }}>no figure in the note</text>
                </g>
              )}

              {/* Verdict */}
              <NodePanel
                x={552}
                y={y}
                w={308}
                h={66}
                accent={r.vAccent}
                emphasis={chosen}
                align="left"
                title={r.verdict}
                sub={[...r.why]}
                titleSize={16}
                subSize={12}
              />
            </g>
          );
        })}
      </EditorialFrame>
    </DiagramLightbox>
  );
}
