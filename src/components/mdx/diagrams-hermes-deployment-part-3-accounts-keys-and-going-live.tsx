/**
 * Hermes Deployment Part 3 diagrams: the sign-up map, the key-holder
 * matrix, the round 6 to round 7 night, the first loop (S2) and the
 * scope hunt. Editorial SVG, themed to site colors, animated with CSS
 * keyframes (see diagram-hermes-deployment-motion.tsx). Base styles are
 * the finished diagram; motion only runs when the reader allows it.
 *
 * All data lives in this file: MDX can only pass string props.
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
  travel,
  motionCss,
} from "./diagram-hermes-deployment-motion";

interface DiagramProps {
  caption?: string;
}

/** A chip that sits just above a panel's top edge, right-aligned. */
function TopTag({
  x,
  y,
  w,
  label,
  accent,
}: {
  x: number;
  y: number;
  w: number;
  label: string;
  accent: DiagramAccent;
}) {
  return <Chip x={x + w - 10} y={y - 24} label={label} accent={accent} fontSize={11} filled anchor="end" />;
}

/** A small padlock, the "locked file" mark. */
function Lock({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path
        d={`M${x + 3},${y + 8} L${x + 3},${y + 5} A5,5 0 0 1 ${x + 13},${y + 5} L${x + 13},${y + 8}`}
        fill="none"
        className="stroke-emerald-500"
        strokeWidth="2"
      />
      <rect x={x} y={y + 8} width={16} height={12} rx={2.5} className="fill-emerald-500/80" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Sign-up map                                                      */
/* ------------------------------------------------------------------ */

const MAP_TOP = 92;
const MAP_TILE_H = 60;
const MAP_TILE_STEP = 72;
const MAP_ENV_H = 108;
const MAP_ENV_STEP = 128;
const MAP_MID = 338;

const MAP_TILES = [
  { t: "GitHub", s: "Pro, two bots, branch rules", who: "DAVE + GATE", accent: "muted", later: false },
  { t: "Atlassian", s: "org setting, two bots, tokens", who: "DAVE + SGT", accent: "amber", later: false },
  { t: "Telegram", s: "three bots from BotFather", who: "DAVE SGT BETTY", accent: "muted", later: false },
  { t: "Anthropic", s: "workspace, limit, API key", who: "BETTY", accent: "muted", later: false },
  { t: "OpenCode Go", s: "USD 10 a month plan", who: "SGT", accent: "muted", later: false },
  { t: "Context7", s: "free key, can wait", who: "DAVE", accent: "muted", later: true },
  { t: "Brave Search", s: "free tier, can wait", who: "DAVE SGT BETTY", accent: "muted", later: true },
] as const;

const MAP_ENVS = [
  { t: "Dave's .env", s: ["6 prompts, 2 can wait", "+ 2 script-made keys", "-rw------- own user only"], emphasis: false },
  { t: "Sgt's .env", s: ["5 prompts, 1 can wait", "+ GATE_PM_KEY (script)", "-rw------- own user only"], emphasis: false },
  { t: "The gate's .env", s: ["1 prompt: GH_TOKEN", "for Sgt's bot, Sgt holds none", "-rw------- own user only"], emphasis: true },
  { t: "Betty's .env", s: ["5 prompts, 2 can wait", "Console key, own workspace", "-rw------- own user only"], emphasis: false },
] as const;

const mapTileCy = (i: number) => MAP_TOP + MAP_TILE_H / 2 + i * MAP_TILE_STEP;
const mapEnvCy = (j: number) => MAP_TOP + MAP_ENV_H / 2 + j * MAP_ENV_STEP;

const MAP_ANIMS = [
  ...MAP_TILES.flatMap((_, i) => [
    lit(`hd3m-t${i}`, 3 + i * 5, 0.28),
    travel(`hd3m-p${i}`, 3 + i * 5, 22),
  ]),
  travel("hd3m-mid", 38, 22),
  lit("hd3m-me", 38, 0.28),
  ...MAP_ENVS.flatMap((_, j) => [
    travel(`hd3m-q${j}`, 48 + j * 8, 22),
    lit(`hd3m-e${j}`, 51 + j * 8, 0.28),
  ]),
];
const MAP_CSS = motionCss(20, MAP_ANIMS);

/**
 * Seven places to sign up feed one person at a hidden prompt, who fills
 * four locked files. The fan-in and fan-out are buses, so nothing crosses.
 */
export function HermesSignUpMapDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Seven places to sign up, one person at a hidden prompt, four locked files. GitHub fills Dave's file and the gate's file but never Sgt's."
      }
    >
      <EditorialFrame
        id="hd3-map"
        w={880}
        h={632}
        eyebrow="The Sign-Up Map"
        chips={[
          { label: "7 sign-ups", accent: "cyan" },
          { label: "4 locked files", accent: "emerald" },
        ]}
        footerRight="Sign up · type once · lock"
      >
        <MotionStyle css={MAP_CSS} />
        <SectionLabel x={20} y={76} label="Sign up" accent="cyan" />
        <SectionLabel x={344} y={76} label="Type once" accent="primary" />
        <SectionLabel x={580} y={76} label="Four locked files" accent="emerald" />

        {/* Fan-in bus */}
        <path d={`M322,${mapTileCy(0)} L322,${mapTileCy(6)}`} fill="none" className="stroke-cyan-500/50" strokeWidth="1.5" />
        {MAP_TILES.map((tile, i) => (
          <FlowLine key={tile.t} id="hd3-map" d={`M300,${mapTileCy(i)} L322,${mapTileCy(i)}`} accent="cyan" arrow={false} />
        ))}
        <FlowLine id="hd3-map" d={`M322,${MAP_MID} L344,${MAP_MID}`} accent="primary" />

        {/* Sign-up tiles */}
        {MAP_TILES.map((tile, i) => {
          const y = MAP_TOP + i * MAP_TILE_STEP;
          return (
            <g key={tile.t} className={`hd3m-t${i}`}>
              <NodePanel
                x={20}
                y={y}
                w={280}
                h={MAP_TILE_H}
                accent={tile.accent}
                emphasis={tile.accent === "amber"}
                variant={tile.later ? "dashed" : "solid"}
                align="left"
                title={tile.t}
                sub={[tile.s]}
                titleSize={16}
                subSize={12.5}
              />
              <Chip x={288} y={y + 8} label={tile.who} accent={tile.accent === "amber" ? "amber" : "cyan"} fontSize={11} anchor="end" />
            </g>
          );
        })}

        {/* The person at the prompt */}
        <g className="hd3m-me">
          <NodePanel
            x={344}
            y={263}
            w={192}
            h={150}
            accent="primary"
            emphasis
            title="Me, one evening"
            sub={["phase2_keys.sh", "17 hidden prompts,", "safe to rerun"]}
            titleSize={17}
            subSize={12.5}
            terminal
          />
        </g>

        {/* Fan-out bus */}
        <FlowLine id="hd3-map" d={`M536,${MAP_MID} L558,${MAP_MID}`} accent="emerald" arrow={false} />
        <path d={`M558,${mapEnvCy(0)} L558,${mapEnvCy(3)}`} fill="none" className="stroke-emerald-500/50" strokeWidth="1.5" />
        {MAP_ENVS.map((env, j) => (
          <FlowLine key={env.t} id="hd3-map" d={`M558,${mapEnvCy(j)} L580,${mapEnvCy(j)}`} accent="emerald" />
        ))}

        {/* The four locked files */}
        {MAP_ENVS.map((env, j) => {
          const y = MAP_TOP + j * MAP_ENV_STEP;
          return (
            <g key={env.t} className={`hd3m-e${j}`}>
              <NodePanel
                x={580}
                y={y}
                w={280}
                h={MAP_ENV_H}
                accent="emerald"
                emphasis={env.emphasis}
                align="left"
                title={env.t}
                sub={[...env.s]}
                titleSize={17}
                subSize={12.5}
              />
              <Lock x={826} y={y + 12} />
            </g>
          );
        })}

        {/* Key pulses */}
        {MAP_TILES.map((tile, i) => (
          <Pulse key={tile.t} x={300} y={mapTileCy(i)} cls={`hd3m-p${i}`} accent="cyan" r={4} />
        ))}
        <Pulse x={322} y={MAP_MID} cls="hd3m-mid" accent="primary" r={4} />
        {MAP_ENVS.map((env, j) => (
          <Pulse key={env.t} x={558} y={mapEnvCy(j)} cls={`hd3m-q${j}`} accent="emerald" r={4} />
        ))}
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Who holds which key                                              */
/* ------------------------------------------------------------------ */

type Cell = "now" | "wait" | "script" | "hash" | "never" | "";

const KEY_COLS = [
  { t: "Dave", s: ["6 typed", "2 can wait"], accent: "muted" },
  { t: "Sgt", s: ["5 typed", "1 can wait"], accent: "muted" },
  { t: "The gate", s: ["1 typed", "0 can wait"], accent: "emerald" },
  { t: "Betty", s: ["5 typed", "2 can wait"], accent: "muted" },
] as const;

const KEY_ROWS: { name: string; src: string; cells: [Cell, Cell, Cell, Cell]; key?: boolean }[] = [
  { name: "TELEGRAM_BOT_TOKEN", src: "Telegram", cells: ["now", "now", "", "now"] },
  { name: "TELEGRAM_HOME_CHANNEL", src: "Telegram", cells: ["now", "now", "", "now"] },
  { name: "GH_TOKEN (Dave's bot)", src: "GitHub", cells: ["now", "", "", ""] },
  { name: "GH_TOKEN (Sgt's bot)", src: "GitHub", cells: ["", "never", "now", ""], key: true },
  { name: "ATLASSIAN_MCP_BASIC", src: "Atlassian", cells: ["now", "now", "", "wait"] },
  { name: "OPENCODE_GO_API_KEY", src: "OpenCode", cells: ["", "now", "", ""] },
  { name: "ANTHROPIC_API_KEY", src: "Anthropic", cells: ["", "", "", "now"] },
  { name: "CONTEXT7_API_KEY", src: "Context7", cells: ["wait", "", "", ""] },
  { name: "BRAVE_SEARCH_API_KEY", src: "Brave", cells: ["wait", "wait", "", "wait"] },
  { name: "LLM_API_KEY", src: "script", cells: ["script", "", "", ""] },
  { name: "Dave's memory key", src: "script", cells: ["script", "", "", ""] },
  { name: "GATE_PM_KEY", src: "script", cells: ["", "script", "hash", ""] },
];

const KEY_ROW_Y = (i: number) => 150 + i * 34 + (i >= 9 ? 20 : 0);
const KEY_COL_CX = (k: number) => 370 + k * 140;

const KEY_ANIMS = [
  ...KEY_ROWS.map((_, i) => lit(`hd3k-r${i}`, 3 + i * 5.5, 0.25)),
  lit("hd3k-gate", 3, 0.5),
];
const KEY_CSS = motionCss(20, KEY_ANIMS);

function KeyGlyph({ cell, cx, cy }: { cell: Cell; cx: number; cy: number }) {
  if (cell === "now") return <circle cx={cx} cy={cy} r={7} className={DIAGRAM_ACCENTS.cyan.fill} />;
  if (cell === "wait")
    return <circle cx={cx} cy={cy} r={6.5} fill="none" className="stroke-foreground/50" strokeWidth="2" />;
  if (cell === "script")
    return (
      <rect
        x={cx - 6}
        y={cy - 6}
        width={12}
        height={12}
        transform={`rotate(45 ${cx} ${cy})`}
        className={DIAGRAM_ACCENTS.violet.fill}
      />
    );
  if (cell === "hash") {
    const w = monoWidth("SHA-256", 11) + 18;
    return <Chip x={cx - w / 2} y={cy - 11} label="SHA-256" accent="emerald" fontSize={11} filled />;
  }
  if (cell === "never") {
    const w = monoWidth("NEVER", 11) + 18;
    return <Chip x={cx - w / 2} y={cy - 11} label="NEVER" accent="red" fontSize={11} filled />;
  }
  return null;
}

/**
 * Twelve key rows by four holders. Seventeen typed values and three
 * script-made keys; Sgt's GitHub token is the empty cell that matters.
 */
export function HermesKeyHolderMatrixDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Who holds which key. The 17 typed values and three script-made keys, by holder. Sgt's GitHub token lives only in the gate, and the gate keeps just a hash of Sgt's own key."
      }
    >
      <EditorialFrame
        id="hd3-keys"
        w={880}
        h={664}
        eyebrow="Who Holds Which Key"
        chips={[
          { label: "17 typed, 3 script-made", accent: "cyan" },
          { label: "Sgt holds no GitHub token", accent: "emerald" },
        ]}
        footerRight="Names only · values never printed"
      >
        <MotionStyle css={KEY_CSS} />

        {/* Gate column highlight */}
        <g className="hd3k-gate">
          <rect x={580} y={144} width={140} height={434} rx={8} className="fill-emerald-500/[0.07] stroke-emerald-500/40" strokeWidth="1" />
        </g>

        {/* Column headers */}
        {KEY_COLS.map((c, k) => (
          <NodePanel
            key={c.t}
            x={KEY_COL_CX(k) - 64}
            y={66}
            w={128}
            h={70}
            accent={c.accent}
            emphasis={c.accent === "emerald"}
            title={c.t}
            sub={[...c.s]}
            titleSize={17}
            subSize={12.5}
          />
        ))}
        <SectionLabel x={20} y={110} label="Key" accent="cyan" />

        {/* Rows */}
        {KEY_ROWS.map((r, i) => {
          const y = KEY_ROW_Y(i);
          return (
            <g key={r.name} className={`hd3k-r${i}`}>
              <rect
                x={20}
                y={y}
                width={840}
                height={32}
                rx={6}
                className={
                  r.key
                    ? "fill-emerald-500/10 stroke-emerald-500/60"
                    : i % 2 === 0
                      ? "fill-foreground/[0.04]"
                      : "fill-foreground/[0.015]"
                }
                strokeWidth="1.25"
              />
              <text x={34} y={y + 21} className="fill-foreground font-mono" style={{ fontSize: 13 }}>
                {r.name}
              </text>
              <text
                x={284}
                y={y + 21}
                textAnchor="end"
                className="fill-muted-foreground font-mono"
                style={{ fontSize: 12 }}
              >
                {r.src}
              </text>
              {r.cells.map((cell, k) => (
                <KeyGlyph key={k} cell={cell} cx={KEY_COL_CX(k)} cy={y + 16} />
              ))}
            </g>
          );
        })}
        <text
          x={34}
          y={KEY_ROW_Y(9) - 7}
          className="fill-muted-foreground font-mono font-semibold uppercase"
          style={{ fontSize: 11, letterSpacing: "0.14em" }}
        >
          Made by scripts, never typed
        </text>

        {/* Legend */}
        <g>
          <circle cx={34} cy={602} r={7} className={DIAGRAM_ACCENTS.cyan.fill} />
          <text x={50} y={607} className="fill-muted-foreground font-mono" style={{ fontSize: 12 }}>
            typed now (12)
          </text>
          <circle cx={250} cy={602} r={6.5} fill="none" className="stroke-foreground/50" strokeWidth="2" />
          <text x={266} y={607} className="fill-muted-foreground font-mono" style={{ fontSize: 12 }}>
            can wait (5)
          </text>
          <rect
            x={434}
            y={596}
            width={12}
            height={12}
            transform="rotate(45 440 602)"
            className={DIAGRAM_ACCENTS.violet.fill}
          />
          <text x={456} y={607} className="fill-muted-foreground font-mono" style={{ fontSize: 12 }}>
            script-made (3)
          </text>
        </g>
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 3. The night, round 6 to round 7                                    */
/* ------------------------------------------------------------------ */

const NIGHT_ROWS: {
  utc: string;
  et: string;
  gap: string;
  t: string;
  s: string;
  tag: string;
  accent: DiagramAccent;
  emphasis: boolean;
}[] = [
  { utc: "03:31Z", et: "10:31 p.m. ET", gap: "+10 min", t: "Round 6 runs", s: "keys stored, gate and jobs set, Dave's Jira token refused", tag: "ROUND 6", accent: "cyan", emphasis: false },
  { utc: "03:41Z", et: "10:41 p.m. ET", gap: "+10 min", t: "Nobody answers", s: "three gateways up, zero replies in Telegram", tag: "SILENT", accent: "red", emphasis: false },
  { utc: "03:51Z", et: "10:51 p.m. ET", gap: "+11 min", t: "Telegram extra installed", s: "hq-telegram.sh, run as root; all three gateways connect", tag: "FIX 1", accent: "emerald", emphasis: false },
  { utc: "04:02Z", et: "11:02 p.m. ET", gap: "+14 min", t: "Anthropic extra for Betty", s: "hq-betty.sh adds the extra; Betty can think again", tag: "FIX 2", accent: "emerald", emphasis: false },
  { utc: "04:16Z", et: "11:16 p.m. ET", gap: "+1 h 18 min", t: "Round 7, run 1: no Jira", s: "110 tool calls; the lookup tools return 403 on read:me", tag: "110 CALLS", accent: "amber", emphasis: false },
  { utc: "05:34Z", et: "12:34 a.m. ET", gap: "+26 min", t: "Round 7, run 3: PASS", s: "2.5 minutes; PR #2 opened, test green, PR: link posted", tag: "== PASS", accent: "emerald", emphasis: true },
  { utc: "06:00Z", et: "1:00 a.m. ET", gap: "+7 h", t: "Sgt's Go plan hits its limit", s: "HTTP 429, five-hour window; Hermes waits 600 s per retry", tag: "429", accent: "amber", emphasis: false },
  { utc: "13:01Z", et: "8:01 a.m. ET", gap: "", t: "S2: Sgt merges PR #2", s: "approve + squash through the gate, merge commit 5702374", tag: "MERGED", accent: "emerald", emphasis: true },
];

const NIGHT_Y = (i: number) => 76 + i * 66;

const NIGHT_ANIMS = [
  ...NIGHT_ROWS.map((_, i) => lit(`hd3t-r${i}`, 3 + i * 11, 0.25)),
  ...NIGHT_ROWS.slice(0, -1).map((_, i) => travel(`hd3t-p${i}`, 3 + i * 11 + 5, 0, 66)),
];
const NIGHT_CSS = motionCss(26, NIGHT_ANIMS);

/**
 * One night on one axis (2026-12-17 UTC, US Eastern beside it): the
 * silent bots, the two missing add-ons, the 110-call run, the pass, the
 * allowance wall and the merge.
 */
export function HermesNightTimelineDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Round 6 to round 7, 2026-12-17 in UTC with Eastern beside it. Three failures sat between round 6 done and round 7 passed: an add-on that would not install, an add-on for Betty, and a token missing two scopes."
      }
    >
      <EditorialFrame
        id="hd3-night"
        w={880}
        h={652}
        eyebrow="Round 6 to Round 7, One Night"
        chips={[
          { label: "2026-12-17 UTC", accent: "primary" },
          { label: "Eastern = UTC-5", accent: "muted" },
        ]}
        footerRight="Three failures between done and passed"
      >
        <MotionStyle css={NIGHT_CSS} />

        {/* Axis */}
        {NIGHT_ROWS.slice(0, -1).map((r, i) => (
          <path
            key={r.utc}
            d={`M196,${NIGHT_Y(i) + 28} L196,${NIGHT_Y(i + 1) + 28}`}
            fill="none"
            className={i === 6 ? "stroke-amber-500/60" : "stroke-foreground/30"}
            strokeWidth="2"
            strokeDasharray={i === 6 ? "5 5" : undefined}
          />
        ))}

        {NIGHT_ROWS.map((r, i) => {
          const y = NIGHT_Y(i);
          return (
            <g key={r.utc}>
              <g className={`hd3t-r${i}`}>
                <text x={20} y={y + 24} className="fill-foreground font-mono font-bold" style={{ fontSize: 17 }}>
                  {r.utc}
                </text>
                <text x={20} y={y + 43} className="fill-muted-foreground font-mono" style={{ fontSize: 12.5 }}>
                  {r.et}
                </text>
                <circle cx={196} cy={y + 28} r={7} className={`${DIAGRAM_ACCENTS[r.accent].fill}`} />
                <FlowLine id="hd3-night" d={`M205,${y + 28} L222,${y + 28}`} accent={r.accent} />
                <NodePanel
                  x={222}
                  y={y}
                  w={638}
                  h={56}
                  accent={r.accent}
                  emphasis={r.emphasis}
                  align="left"
                  title={r.t}
                  sub={[r.s]}
                  titleSize={17}
                  subSize={12.5}
                />
                <Chip x={848} y={y + 17} label={r.tag} accent={r.accent} fontSize={11} filled anchor="end" />
              </g>
              {r.gap && (
                <text
                  x={178}
                  y={y + 66 - 3}
                  textAnchor="end"
                  className={i === 6 ? "fill-warning font-mono" : "fill-muted-foreground font-mono"}
                  style={{ fontSize: 12 }}
                >
                  {r.gap}
                </text>
              )}
            </g>
          );
        })}

        {NIGHT_ROWS.slice(0, -1).map((r, i) => (
          <Pulse key={r.utc} x={196} y={NIGHT_Y(i) + 28} cls={`hd3t-p${i}`} accent="amber" r={4} />
        ))}
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 4. The first loop (S2)                                              */
/* ------------------------------------------------------------------ */

const LOOP_X = (k: number) => 20 + k * 218;
const LOOP_W = 186;
const LOOP_H = 100;
const LOOP_Y1 = 96;
const LOOP_Y2 = 262;

const LOOP_STEPS: {
  tag: string;
  accent: DiagramAccent;
  emphasis: boolean;
  t: string;
  s: string[];
}[] = [
  { tag: "JIRA", accent: "cyan", emphasis: false, t: "CLAUD-1149 Ready", s: ["CONTRIBUTING.md", "label for-dave"] },
  { tag: "DAVE", accent: "violet", emphasis: false, t: "Supervised pass", s: ["round 7 one-shot,", "work loop paused"] },
  { tag: "GITHUB", accent: "muted", emphasis: false, t: "Branch and PR #2", s: ["Docker sandbox,", "PR: link on item"] },
  { tag: "ACTIONS", accent: "muted", emphasis: false, t: "Check run: test", s: ["GitHub Actions,", "must be green"] },
  { tag: "SGT", accent: "violet", emphasis: false, t: "Sgt's review", s: ["after the reset,", "six-point checklist"] },
  { tag: "GATE", accent: "amber", emphasis: true, t: "pr_merge", s: ["approve + squash,", "head commit pinned"] },
  { tag: "GITHUB", accent: "muted", emphasis: false, t: "Squash merge", s: ["into main as", "5702374"] },
  { tag: "JIRA", accent: "emerald", emphasis: true, t: "Moved to Done", s: ["CLAUD-1149, with", "a Done comment"] },
];

const loopPos = (i: number) => ({ x: LOOP_X(i % 4), y: i < 4 ? LOOP_Y1 : LOOP_Y2 });

const LOOP_AT = (i: number) => 2 + i * 11;
const LOOP_ANIMS = [
  ...LOOP_STEPS.map((_, i) => lit(`hd3l-s${i}`, LOOP_AT(i), 0.25)),
  ...[0, 1, 2].map((i) => travel(`hd3l-a${i}`, LOOP_AT(i) + 5, 32)),
  travel("hd3l-w1", LOOP_AT(3) + 4, 0, 33),
  travel("hd3l-w2", LOOP_AT(3) + 7, -654),
  travel("hd3l-w3", LOOP_AT(3) + 10, 0, 33),
  ...[4, 5, 6].map((i) => travel(`hd3l-a${i}`, LOOP_AT(i) + 5, 32)),
  lit("hd3l-band", LOOP_AT(7) + 2, 0.4),
];
const LOOP_CSS = motionCss(26, LOOP_ANIMS);

/**
 * The real S2 run, step by step, with its receipts: the practice item,
 * Dave's supervised pass, PR #2, the check run, Sgt's review, the gate's
 * merge and the Done comment.
 */
export function HermesFirstLoopDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The first full loop, smoke test S2. PR #2 came from round 7's supervised pass with the work loop paused. Sgt merged it through the gate at 13:01Z."
      }
    >
      <EditorialFrame
        id="hd3-loop"
        w={880}
        h={488}
        eyebrow="The First Loop, Receipts Attached"
        chips={[
          { label: "2026-12-17", accent: "primary" },
          { label: "S2 passed", accent: "emerald" },
        ]}
        footerRight="Jira · Dave · GitHub · Sgt · gate"
      >
        <MotionStyle css={LOOP_CSS} />

        {/* Connectors */}
        {[0, 1, 2].map((k) => (
          <FlowLine
            key={`r1-${k}`}
            id="hd3-loop"
            d={`M${LOOP_X(k) + LOOP_W},${LOOP_Y1 + 50} L${LOOP_X(k + 1)},${LOOP_Y1 + 50}`}
            accent="cyan"
          />
        ))}
        {[0, 1, 2].map((k) => (
          <FlowLine
            key={`r2-${k}`}
            id="hd3-loop"
            d={`M${LOOP_X(k) + LOOP_W},${LOOP_Y2 + 50} L${LOOP_X(k + 1)},${LOOP_Y2 + 50}`}
            accent={k === 0 ? "amber" : "emerald"}
          />
        ))}
        <FlowLine
          id="hd3-loop"
          d={`M${LOOP_X(3) + LOOP_W / 2},${LOOP_Y1 + LOOP_H} L${LOOP_X(3) + LOOP_W / 2},229 L${LOOP_X(0) + LOOP_W / 2},229 L${LOOP_X(0) + LOOP_W / 2},${LOOP_Y2}`}
          accent="cyan"
        />

        {/* Steps */}
        {LOOP_STEPS.map((s, i) => {
          const { x, y } = loopPos(i);
          return (
            <g key={s.t} className={`hd3l-s${i}`}>
              <NodePanel
                x={x}
                y={y}
                w={LOOP_W}
                h={LOOP_H}
                accent={s.accent}
                emphasis={s.emphasis}
                title={s.t}
                sub={s.s}
                titleSize={16}
                subSize={12.5}
              />
              <StepBadge cx={x + 18} cy={y - 15} n={i + 1} accent={s.accent === "muted" ? "primary" : s.accent} />
              <TopTag x={x} y={y} w={LOOP_W} label={s.tag} accent={s.accent} />
            </g>
          );
        })}

        {/* Bottom band */}
        <g className="hd3l-band">
          <NodePanel
            x={20}
            y={388}
            w={840}
            h={52}
            accent="emerald"
            emphasis
            align="left"
            title="What Sgt could not do"
            sub={["no approve tool, no shell; the only GitHub token he can use lives inside the gate"]}
            titleSize={16}
            subSize={12.5}
          />
          <Chip x={846} y={402} label="13:01Z merged" accent="emerald" fontSize={11} filled anchor="end" />
        </g>

        {/* Pulses */}
        {[0, 1, 2].map((i) => (
          <Pulse key={`a${i}`} x={LOOP_X(i) + LOOP_W} y={LOOP_Y1 + 50} cls={`hd3l-a${i}`} accent="cyan" r={4} />
        ))}
        <Pulse x={LOOP_X(3) + LOOP_W / 2} y={LOOP_Y1 + LOOP_H} cls="hd3l-w1" accent="cyan" r={4} />
        <Pulse x={LOOP_X(3) + LOOP_W / 2} y={229} cls="hd3l-w2" accent="cyan" r={4} />
        <Pulse x={LOOP_X(0) + LOOP_W / 2} y={229} cls="hd3l-w3" accent="cyan" r={4} />
        {[4, 5, 6].map((i) => (
          <Pulse
            key={`b${i}`}
            x={LOOP_X(i - 4) + LOOP_W}
            y={LOOP_Y2 + 50}
            cls={`hd3l-a${i}`}
            accent={i === 4 ? "amber" : "emerald"}
            r={4}
          />
        ))}
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 5. The scope hunt                                                   */
/* ------------------------------------------------------------------ */

const SCOPE_X = (k: number) => 20 + k * 290;
const SCOPE_W = 260;
const SCOPE_H = 116;
const SCOPE_Y1 = 90;
const SCOPE_Y2 = 262;

const SCOPE_STEPS: {
  tag: string;
  accent: DiagramAccent;
  emphasis: boolean;
  dashed: boolean;
  t: string;
  s: string[];
  subSize: number;
}[] = [
  { tag: "WRONG APP", accent: "red", emphasis: false, dashed: true, t: "Jira app", s: ["where the guide pointed", "no agent-interface scopes"], subSize: 12.5 },
  { tag: "RIGHT APP", accent: "emerald", emphasis: true, dashed: false, t: "Rovo MCP app", s: ["agent-interface scopes", "are listed only here"], subSize: 12.5 },
  { tag: "ISSUED", accent: "cyan", emphasis: false, dashed: false, t: "Token, first issue", s: ["agent-interface scopes", "no read:me, no read:account"], subSize: 12.5 },
  { tag: "04:16Z", accent: "red", emphasis: false, dashed: false, t: "First live call", s: ["403 Insufficient scopes", "(read:me missing)", "110 tool calls, no Jira"], subSize: 12.5 },
  { tag: "REAL FIX", accent: "amber", emphasis: true, dashed: false, t: "Token, second issue", s: ["+ read:me", "+ read:account", "checked with jira_probe.py"], subSize: 12.5 },
  { tag: "ALSO", accent: "emerald", emphasis: false, dashed: false, t: "Agent-side fixes", s: ["both lookup tools removed", "cloud id named in SOUL.md", "connections toolset off"], subSize: 12.5 },
];

const scopePos = (i: number) => ({ x: SCOPE_X(i % 3), y: i < 3 ? SCOPE_Y1 : SCOPE_Y2 });

const SCOPE_AT = (i: number) => 3 + i * 14;
const SCOPE_ANIMS = [
  ...SCOPE_STEPS.map((_, i) => lit(`hd3s-s${i}`, SCOPE_AT(i), 0.25)),
  travel("hd3s-a0", SCOPE_AT(0) + 6, 30),
  travel("hd3s-a1", SCOPE_AT(1) + 6, 30),
  travel("hd3s-w1", SCOPE_AT(2) + 4, 0, 20),
  travel("hd3s-w2", SCOPE_AT(2) + 7, -580),
  travel("hd3s-w3", SCOPE_AT(2) + 10, 0, 36),
  travel("hd3s-a3", SCOPE_AT(3) + 6, 30),
  travel("hd3s-a4", SCOPE_AT(4) + 6, 30),
  lit("hd3s-band", SCOPE_AT(5) + 3, 0.4),
];
const SCOPE_CSS = motionCss(24, SCOPE_ANIMS);

/**
 * The token-scope hunt: the wrong app, the right app, a token that still
 * lacked two scopes, the 403 that exposed it, and the fixes on both sides.
 */
export function HermesScopeHuntDiagram({ caption }: DiagramProps) {
  const cx = (k: number) => SCOPE_X(k) + SCOPE_W / 2;
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The scope hunt. The agent-interface scopes sit under the Rovo MCP app, not Jira, and even that token needed read:me and read:account before the lookup tools would answer."
      }
    >
      <EditorialFrame
        id="hd3-scope"
        w={880}
        h={500}
        eyebrow="The Scope Hunt"
        chips={[
          { label: "agent-interface", accent: "cyan" },
          { label: "2 scopes added", accent: "amber" },
        ]}
        footerRight="Rovo MCP · read:me · read:account"
      >
        <MotionStyle css={SCOPE_CSS} />

        {/* Row connectors */}
        <FlowLine id="hd3-scope" d={`M${SCOPE_X(0) + SCOPE_W},${SCOPE_Y1 + 58} L${SCOPE_X(1)},${SCOPE_Y1 + 58}`} accent="red" dashed />
        <FlowLine id="hd3-scope" d={`M${SCOPE_X(1) + SCOPE_W},${SCOPE_Y1 + 58} L${SCOPE_X(2)},${SCOPE_Y1 + 58}`} accent="emerald" />
        <FlowLine id="hd3-scope" d={`M${SCOPE_X(0) + SCOPE_W},${SCOPE_Y2 + 58} L${SCOPE_X(1)},${SCOPE_Y2 + 58}`} accent="amber" />
        <FlowLine id="hd3-scope" d={`M${SCOPE_X(1) + SCOPE_W},${SCOPE_Y2 + 58} L${SCOPE_X(2)},${SCOPE_Y2 + 58}`} accent="emerald" />
        <FlowLine
          id="hd3-scope"
          d={`M${cx(2)},${SCOPE_Y1 + SCOPE_H} L${cx(2)},226 L${cx(0)},226 L${cx(0)},${SCOPE_Y2}`}
          accent="cyan"
        />

        {SCOPE_STEPS.map((s, i) => {
          const { x, y } = scopePos(i);
          return (
            <g key={s.t} className={`hd3s-s${i}`}>
              <NodePanel
                x={x}
                y={y}
                w={SCOPE_W}
                h={SCOPE_H}
                accent={s.accent}
                emphasis={s.emphasis}
                variant={s.dashed ? "dashed" : "solid"}
                title={s.t}
                sub={s.s}
                titleSize={17}
                subSize={s.subSize}
              />
              <StepBadge cx={x + 18} cy={y - 15} n={i + 1} accent={s.accent} />
              <TopTag x={x} y={y} w={SCOPE_W} label={s.tag} accent={s.accent} />
            </g>
          );
        })}

        {/* Lesson band */}
        <g className="hd3s-band">
          <NodePanel
            x={20}
            y={402}
            w={840}
            h={52}
            accent="amber"
            emphasis
            align="left"
            title="The lesson"
            sub={["a missing scope looked like an agent flailing, not like a clear error"]}
            titleSize={16}
            subSize={12.5}
          />
        </g>

        {/* Pulses */}
        <Pulse x={SCOPE_X(0) + SCOPE_W} y={SCOPE_Y1 + 58} cls="hd3s-a0" accent="red" r={4} />
        <Pulse x={SCOPE_X(1) + SCOPE_W} y={SCOPE_Y1 + 58} cls="hd3s-a1" accent="emerald" r={4} />
        <Pulse x={cx(2)} y={SCOPE_Y1 + SCOPE_H} cls="hd3s-w1" accent="cyan" r={4} />
        <Pulse x={cx(2)} y={226} cls="hd3s-w2" accent="cyan" r={4} />
        <Pulse x={cx(0)} y={226} cls="hd3s-w3" accent="cyan" r={4} />
        <Pulse x={SCOPE_X(0) + SCOPE_W} y={SCOPE_Y2 + 58} cls="hd3s-a3" accent="amber" r={4} />
        <Pulse x={SCOPE_X(1) + SCOPE_W} y={SCOPE_Y2 + 58} cls="hd3s-a4" accent="emerald" r={4} />
      </EditorialFrame>
    </DiagramLightbox>
  );
}
