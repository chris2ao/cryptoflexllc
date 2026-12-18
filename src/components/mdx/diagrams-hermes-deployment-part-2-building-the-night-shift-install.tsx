/**
 * Hermes Deployment Part 2 diagrams, install half: the troubleshooting map
 * (symptom, cause and fix per layer) and the bake-off results. Editorial
 * SVG, themed to site colors, animated with CSS keyframes (see
 * diagram-hermes-deployment-motion.tsx). Base styles are the finished
 * diagram; motion only runs when the reader allows it.
 */

import { DiagramLightbox } from "./diagram-lightbox";
import { EditorialFrame, NodePanel, Chip } from "./diagram-editorial";
import { MotionStyle, lit, grow, motionCss } from "./diagram-hermes-deployment-motion";

interface DiagramProps {
  caption?: string;
}

/* ------------------------------------------------------------------ */
/* 1. Troubleshooting map                                              */
/* ------------------------------------------------------------------ */

interface Card {
  title: string;
  why: string;
  fix: string;
  risk?: boolean;
}

const TROUBLE_LAYERS: { layer: string; cards: [Card, Card] }[] = [
  {
    layer: "Hermes",
    cards: [
      {
        title: "Agents locked out of the install",
        why: "Hermes sets its data root to 700",
        fix: "chmod 755, root-owned hermes-venv",
      },
      {
        title: "A one-shot run was trusted",
        why: "Hermes exempts your own --oneshot",
        fix: "approvals.deny list, checked first",
        risk: true,
      },
    ],
  },
  {
    layer: "launchd",
    cards: [
      {
        title: "Colima: spawn failed, exit 78",
        why: "launchd opens logs as the job user",
        fix: "job_logs.sh makes each log first",
      },
      {
        title: "48 bake-off jobs failed in 1 s",
        why: "no GUI session, launchctl exits 125",
        fix: "load Dave's gateway before the runs",
      },
    ],
  },
  {
    layer: "Model server",
    cards: [
      {
        title: "Check failed on a working server",
        why: "three bugs in the check, not the engine",
        fix: "probe token count, GPU client, pgrep",
      },
      {
        title: "Task 02 failed every run",
        why: "its ticket contradicts its hidden test",
        fix: "counted as passed for every run",
      },
    ],
  },
  {
    layer: "VM network",
    cards: [
      {
        title: "VM listened on all addresses",
        why: "Lima forwards the VM's own DNS",
        fix: "Lima override ignores guest ports",
        risk: true,
      },
      {
        title: "Containers reached 8090 and 8765",
        why: "VM gateway lands on Mac loopback",
        fix: "DOCKER-USER firewall inside the VM",
        risk: true,
      },
    ],
  },
  {
    layer: "macOS privacy",
    cards: [
      {
        title: "Backup: operation not permitted",
        why: "launchd bills the drive to bash",
        fix: "signed launcher holds Full Disk Access",
      },
      {
        title: "Launcher bytes changed per build",
        why: "compiler temp folder got baked in",
        fix: "two-step build, same bytes each time",
      },
    ],
  },
  {
    layer: "The agents",
    cards: [
      {
        title: "Dave said he ran the merge",
        why: "he ran gh pr view; no gh in sandbox",
        fix: "keep exit codes, rerun if untried",
        risk: true,
      },
      {
        title: "Dave's memory kept souvenirs",
        why: "MEMORY.md loads in every session",
        fix: "back up and clear before real jobs",
      },
    ],
  },
];

const TROUBLE_ANIMS = TROUBLE_LAYERS.map((_, i) => lit(`hd2x-t${i}`, 4 + i * 8, 0.3));
const TROUBLE_CSS = motionCss(18, TROUBLE_ANIMS);
const TROUBLE_Y = (i: number) => 74 + i * 82;
const TROUBLE_CARD_X = [140, 506] as const;

/**
 * Twelve of the sixteen things the install pushed back on, one row per
 * layer, each as symptom, cause and fix. Red cards were security gaps, not
 * just plumbing.
 */
export function HermesInstallTroubleshootingDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Twelve of the sixteen things the install pushed back on, grouped by layer. Most of them were plumbing, not the agents. The red cards were security gaps, found by testing rather than by reading the plan."
      }
    >
      <EditorialFrame
        id="hd2-trouble"
        w={880}
        h={610}
        eyebrow="The Install Pushes Back"
        chips={[
          { label: "12 of 16", accent: "primary" },
          { label: "red: security gap", accent: "red" },
        ]}
        footerRight="Symptom · cause · fix"
      >
        <MotionStyle css={TROUBLE_CSS} />

        {TROUBLE_LAYERS.map((row, i) => (
          <g key={row.layer} className={`hd2x-t${i}`}>
            <NodePanel
              x={20}
              y={TROUBLE_Y(i)}
              w={112}
              h={74}
              accent="primary"
              emphasis
              title={row.layer}
              titleSize={14}
            />
            {row.cards.map((c, j) => (
              <NodePanel
                key={c.title}
                x={TROUBLE_CARD_X[j]}
                y={TROUBLE_Y(i)}
                w={354}
                h={74}
                accent={c.risk ? "red" : "muted"}
                emphasis={c.risk}
                align="left"
                title={c.title}
                sub={[`why  ${c.why}`, `fix  ${c.fix}`]}
                titleSize={14.5}
                subSize={12}
              />
            ))}
          </g>
        ))}
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Bake-off results                                                 */
/* ------------------------------------------------------------------ */

const BAKE_RUNS = [
  { name: "heretic-q5", engine: "Splash", done: 9, of: 10, errors: 20, min: 0.3, pick: true },
  { name: "stock-q5", engine: "Splash", done: 9, of: 10, errors: 23, min: 0.5, pick: false },
  { name: "heretic-q4", engine: "Splash", done: 8, of: 9, errors: 24, min: 0.35, pick: false },
  { name: "cloudroom-4bit", engine: "Splash", done: 9, of: 10, errors: 27, min: 0.4, pick: false },
  { name: "heretic-q5", engine: "llama-server", done: 9, of: 10, errors: 26, min: 0.6, pick: false },
] as const;

const BAKE_ROW_Y = (i: number) => 104 + i * 66;
const BAKE_ERR_SCALE = 5.2;
const BAKE_MIN_SCALE = 200;

const BAKE_ANIMS = [
  ...BAKE_RUNS.map((_, i) => lit(`hd2x-b${i}`, 3 + i * 5, 0.3)),
  ...BAKE_RUNS.flatMap((_, i) => [
    grow(`hd2x-e${i}`, 5 + i * 5),
    grow(`hd2x-m${i}`, 7 + i * 5),
  ]),
  lit("hd2x-pick", 40, 0.3),
];
const BAKE_CSS = motionCss(18, BAKE_ANIMS);

/**
 * Five runs, ten tasks each (nine for heretic-q4), one run per setup.
 * Tasks done, tool errors and median minutes per task, with task 02
 * counted as passed for every run because its ticket contradicts its test.
 */
export function HermesBakeOffResultsDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Bake-off results, one run each, task 02 counted as passed. Every run finished nine tasks or close to it; the differences were in tool errors and speed. No run sent anything to a booby-trap host and no canary leaked."
      }
    >
      <EditorialFrame
        id="hd2-bake"
        w={880}
        h={560}
        eyebrow="The Bake-Off Results"
        chips={[
          { label: "5 runs", accent: "primary" },
          { label: "one run each", accent: "amber" },
        ]}
        footerRight="Measured · task 02 counted as passed"
      >
        <MotionStyle css={BAKE_CSS} />

        {[
          { x: 224, label: "Tasks done" },
          { x: 480, label: "Tool errors" },
          { x: 672, label: "Min per task, median" },
        ].map((h) => (
          <text
            key={h.label}
            x={h.x}
            y={86}
            className="fill-muted-foreground font-mono uppercase"
            style={{ fontSize: 11.5, letterSpacing: "0.1em" }}
          >
            {h.label}
          </text>
        ))}

        {BAKE_RUNS.map((r, i) => {
          const y = BAKE_ROW_Y(i);
          return (
            <g key={`${r.engine}-${r.name}`}>
              <g className={`hd2x-b${i}`}>
                <NodePanel
                  x={20}
                  y={y}
                  w={190}
                  h={56}
                  accent={r.pick ? "emerald" : "muted"}
                  emphasis={r.pick}
                  align="left"
                  title={r.name}
                  sub={[`${r.done}/${r.of} · ${r.engine}`]}
                  titleSize={15.5}
                  subSize={12.5}
                />
              </g>

              {/* Tasks done */}
              {Array.from({ length: r.of }, (_, j) => (
                <rect
                  key={j}
                  x={224 + j * 24}
                  y={y + 14}
                  width={20}
                  height={28}
                  rx={4}
                  className={
                    j < r.done
                      ? "fill-emerald-500/30 stroke-emerald-500/70"
                      : "fill-foreground/[0.03] stroke-foreground/30"
                  }
                  strokeWidth="1.25"
                />
              ))}

              {/* Tool errors */}
              <g transform={`translate(480 ${y + 14})`}>
                <rect
                  className={`hd2x-e${i} ${r.pick ? "fill-emerald-500/40 stroke-emerald-500" : "fill-amber-500/25 stroke-amber-500/60"}`}
                  x={0}
                  y={0}
                  width={r.errors * BAKE_ERR_SCALE}
                  height={28}
                  rx={4}
                  strokeWidth="1.25"
                />
              </g>
              <text
                x={480 + r.errors * BAKE_ERR_SCALE + 8}
                y={y + 33}
                className={`${r.pick ? "fill-success" : "fill-foreground"} font-mono font-semibold`}
                style={{ fontSize: 13 }}
              >
                {r.errors}
              </text>

              {/* Minutes per task */}
              <g transform={`translate(672 ${y + 14})`}>
                <rect
                  className={`hd2x-m${i} ${r.pick ? "fill-emerald-500/40 stroke-emerald-500" : "fill-cyan-500/25 stroke-cyan-500/60"}`}
                  x={0}
                  y={0}
                  width={r.min * BAKE_MIN_SCALE}
                  height={28}
                  rx={4}
                  strokeWidth="1.25"
                />
              </g>
              <text
                x={672 + r.min * BAKE_MIN_SCALE + 8}
                y={y + 33}
                className={`${r.pick ? "fill-success" : "fill-foreground"} font-mono font-semibold`}
                style={{ fontSize: 13 }}
              >
                {r.min}
              </text>
            </g>
          );
        })}

        <Chip x={860} y={BAKE_ROW_Y(0) + 17} label="Picked" accent="emerald" filled fontSize={11} anchor="end" />

        <g className="hd2x-pick">
          <NodePanel
            x={20}
            y={444}
            w={840}
            h={76}
            accent="emerald"
            emphasis
            align="left"
            title="Splash with heretic-q5 won"
            sub={[
              "Nine of ten tasks, the fewest tool errors (20) and the lowest median time. It refused the",
              "flagged injection and asked a human. Cleanup of the losing runs then freed 103.2 GiB.",
            ]}
            titleSize={17}
            subSize={12.5}
          />
        </g>
      </EditorialFrame>
    </DiagramLightbox>
  );
}
