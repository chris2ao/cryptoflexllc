/**
 * "Outgrowing the Mac Mini" blog post diagrams, part two: the runbook
 * (script guardrails, the two-session handshake, the address swap) and the
 * plan-versus-reality comparison. Editorial SVG, themed to site colors,
 * animated with CSS keyframes (see diagrams-mac-studio-motion.tsx).
 */

import { DiagramLightbox } from "./diagram-lightbox";
import {
  EditorialFrame,
  NodePanel,
  FlowLine,
  Chip,
  SectionLabel,
  StepBadge,
  monoWidth,
  type DiagramAccent,
} from "./diagram-editorial";
import {
  MOTION_OK,
  MotionStyle,
  litFrames,
  travelFrames,
} from "./diagrams-mac-studio-motion";

interface DiagramProps {
  caption?: string;
}

/* ------------------------------------------------------------------ */
/* 5. Script guardrails                                                */
/* ------------------------------------------------------------------ */

const GATES = [
  { title: "Right Mac", sub: "checks the hardware model before anything else", refuse: "Refuses the wrong Mac" },
  { title: "Armed", sub: "nothing changes until I run the arming script", refuse: "Dry-run only until armed" },
  { title: "Pinned and dated", sub: "sha256 fingerprint of each script, 30-day expiry", refuse: "Edited or expired" },
  { title: "In order", sub: "the previous step must have left its marker", refuse: "No marker, no run" },
  { title: "Yours only", sub: "sudo and settings scripts stay out of Claude Code", refuse: "Refuses in Claude Code" },
] as const;

const GATE_X = 72;
const GATE_W = 490;
const GATE_Y = (i: number) => 138 + i * 68;

const GATES_CSS = [
  ...GATES.map((_, i) => litFrames(`msm-g-r${i}`, 6 + i * 13, 0.3)),
  litFrames("msm-g-end", 72, 0.3),
  `${MOTION_OK} {`,
  ...GATES.map(
    (_, i) => `.msm-g-r${i} { animation: msm-g-r${i} 15s ease-in-out infinite; }`
  ),
  `.msm-g-end { animation: msm-g-end 15s ease-in-out infinite; }`,
  `}`,
].join("\n");

/**
 * A step is only allowed to change something after it clears five gates,
 * each with its own refusal. The last stage is the script checking itself
 * and reporting DONE or FAILED.
 */
export function ScriptGuardrailGatesDiagram({ caption }: DiagramProps) {
  const endY = GATE_Y(GATES.length - 1) + 68;
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Before a migration script changes anything it must clear five gates: the right Mac, armed by hand, an unedited and unexpired fingerprint, the previous step's marker, and not a script that belongs to the owner. Each gate refuses on its own. The script then checks itself and logs STEP DONE or STEP FAILED."
      }
    >
      <EditorialFrame
        id="msm-gates"
        w={880}
        h={576}
        eyebrow="How the Scripts Stay Safe"
        chips={[
          { label: "5 gates", accent: "amber" },
          { label: "each refuses alone", accent: "red" },
        ]}
        footerRight="Runbook guardrails"
      >
        <MotionStyle css={GATES_CSS} />

        {/* Entry */}
        <NodePanel
          x={GATE_X}
          y={70}
          w={GATE_W}
          h={54}
          accent="cyan"
          title="A step is asked to run"
          sub={["one step per message"]}
          titleSize={17}
          subSize={12.5}
          terminal={false}
        />
        <FlowLine id="msm-gates" d={`M${GATE_X + GATE_W / 2},124 L${GATE_X + GATE_W / 2},${GATE_Y(0) - 1}`} accent="cyan" />

        {GATES.map((g, i) => {
          const y = GATE_Y(i);
          const cx = GATE_X + GATE_W / 2;
          return (
            <g key={g.title} className={`msm-g-r${i}`}>
              <StepBadge cx={40} cy={y + 27} n={i + 1} accent="amber" />
              <NodePanel
                x={GATE_X}
                y={y}
                w={GATE_W}
                h={54}
                accent="amber"
                align="left"
                title={g.title}
                sub={[g.sub]}
                titleSize={17}
                subSize={12.5}
              />
              <FlowLine
                id="msm-gates"
                d={`M${GATE_X + GATE_W},${y + 27} L${GATE_X + GATE_W + 40},${y + 27}`}
                accent="red"
                dashed
              />
              <Chip
                x={GATE_X + GATE_W + 46}
                y={y + 27 - 11.5}
                label={g.refuse}
                accent="red"
                filled
                fontSize={11.5}
              />
              {i < GATES.length - 1 && (
                <FlowLine id="msm-gates" d={`M${cx},${y + 54} L${cx},${y + 67}`} accent="amber" />
              )}
            </g>
          );
        })}
        <FlowLine
          id="msm-gates"
          d={`M${GATE_X + GATE_W / 2},${GATE_Y(GATES.length - 1) + 54} L${GATE_X + GATE_W / 2},${endY - 1}`}
          accent="emerald"
        />

        <g className="msm-g-end">
          <NodePanel
            x={GATE_X}
            y={endY}
            w={GATE_W}
            h={54}
            accent="emerald"
            emphasis
            align="left"
            title="Runs, then checks itself"
            sub={["prints STEP DONE or STEP FAILED, and logs it"]}
            titleSize={17}
            subSize={12.5}
          />
          <Chip
            x={GATE_X + GATE_W + 46}
            y={endY + 27 - 11.5}
            label="Changes the Mac"
            accent="emerald"
            filled
            fontSize={11.5}
          />
        </g>
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Two sessions, one handshake                                      */
/* ------------------------------------------------------------------ */

const HS_LANES = { studio: 150, owner: 440, mini: 730 } as const;

interface HsMessage {
  from: keyof typeof HS_LANES;
  to: keyof typeof HS_LANES;
  label: string;
  note?: string;
  accent: DiagramAccent;
  gate?: boolean;
}

const HS_MESSAGES: readonly HsMessage[] = [
  { from: "studio", to: "mini", label: "STEP <id> RUN", accent: "cyan" },
  { from: "mini", to: "studio", label: "STEP <id> DONE", accent: "emerald" },
  { from: "owner", to: "mini", label: "", note: "before the freeze", accent: "amber", gate: true },
  { from: "studio", to: "mini", label: "STEP 4.1 RUN", accent: "cyan" },
  { from: "mini", to: "studio", label: "STEP 4.1 DONE", accent: "emerald" },
  {
    from: "mini",
    to: "studio",
    label: "HOLD needs owner",
    note: "anything off-plan: everything stops until I say continue",
    accent: "red",
  },
] as const;

const HS_Y = (i: number) => 176 + i * 64;
const HS_CYCLE = 18;

const HS_CSS = [
  ...HS_MESSAGES.map((_, i) => litFrames(`msm-h-m${i}`, 4 + i * 14, 0.28)),
  ...HS_MESSAGES.map((m, i) => {
    const dist = Math.abs(HS_LANES[m.to] - HS_LANES[m.from]) - 16;
    const sign = HS_LANES[m.to] > HS_LANES[m.from] ? 1 : -1;
    return travelFrames(`msm-h-d${i}`, 4 + i * 14, sign * dist);
  }),
  `.msm-h-dot { opacity: 0; }`,
  `${MOTION_OK} {`,
  ...HS_MESSAGES.map(
    (_, i) => `.msm-h-m${i} { animation: msm-h-m${i} ${HS_CYCLE}s ease-in-out infinite; }`
  ),
  ...HS_MESSAGES.map(
    (_, i) => `.msm-h-d${i} { animation: msm-h-d${i} ${HS_CYCLE}s linear infinite; }`
  ),
  `}`,
].join("\n");

/**
 * Owner, studio-captain and mini-operator as three lanes. STEP RUN goes
 * out, STEP DONE comes back, the owner gives a GO before the freeze, and
 * any session can answer with HOLD. This is the protocol as designed.
 */
export function TwoSessionHandshakeDiagram({ caption }: DiagramProps) {
  const lanes = [
    { key: "studio", title: "studio-captain", sub: "leads, on the Studio", accent: "primary" },
    { key: "owner", title: "Owner", sub: "passwords, cables, clicks", accent: "amber" },
    { key: "mini", title: "mini-operator", sub: "runs the mini's steps", accent: "cyan" },
  ] as const;
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The messaging protocol as designed: studio-captain sends STEP RUN, mini-operator answers DONE or FAILED, the owner gives the go before the freeze, and either session can send HOLD to stop everything."
      }
    >
      <EditorialFrame
        id="msm-hand"
        w={880}
        h={580}
        eyebrow="Two Sessions, One Handshake"
        chips={[
          { label: "3 messages", accent: "primary" },
          { label: "1 human gate", accent: "amber" },
        ]}
        footerRight="Cross-session messaging"
      >
        <MotionStyle css={HS_CSS} />

        {/* Lane heads and lifelines */}
        {lanes.map((l) => {
          const cx = HS_LANES[l.key];
          return (
            <g key={l.key}>
              <NodePanel
                x={cx - 115}
                y={64}
                w={230}
                h={62}
                accent={l.accent}
                emphasis={l.key === "owner"}
                title={l.title}
                sub={[l.sub]}
                titleSize={17}
                subSize={12.5}
              />
              <path
                d={`M${cx},126 L${cx},536`}
                className="stroke-foreground/25"
                strokeWidth="1.5"
                strokeDasharray="5 5"
                fill="none"
              />
            </g>
          );
        })}

        {/* Messages */}
        {HS_MESSAGES.map((m, i) => {
          const y = HS_Y(i);
          const x1 = HS_LANES[m.from];
          const x2 = HS_LANES[m.to];
          const dir = x2 > x1 ? 1 : -1;
          const sx = x1 + (m.gate ? 75 : 8) * dir;
          const ex = x2 - 8 * dir;
          const mid = (x1 + x2) / 2 + (m.gate ? 38 : 0);
          const labelW = monoWidth(m.label, 14) + 18;
          return (
            <g key={`${m.label}-${i}`}>
              <g className={`msm-h-m${i}`}>
                {m.gate ? (
                  <NodePanel
                    x={x1 - 75}
                    y={y - 21}
                    w={150}
                    h={42}
                    accent="amber"
                    emphasis
                    title="Owner says GO"
                    titleSize={15}
                  />
                ) : null}
                <FlowLine
                  id="msm-hand"
                  d={`M${sx},${y} L${ex},${y}`}
                  accent={m.accent}
                  width={2}
                />
                {m.label ? (
                  <g>
                    <rect
                      x={mid - labelW / 2}
                      y={y - 30}
                      width={labelW}
                      height={22}
                      rx={5}
                      className="fill-surface-1"
                    />
                    <text
                      x={mid}
                      y={y - 14}
                      textAnchor="middle"
                      className={`${
                        m.accent === "cyan"
                          ? "fill-cyan-600"
                          : m.accent === "emerald"
                            ? "fill-success"
                            : "fill-destructive"
                      } font-mono font-bold`}
                      style={{ fontSize: 14 }}
                    >
                      {m.label}
                    </text>
                  </g>
                ) : null}
                {m.note ? (
                  <rect
                    x={(m.gate ? mid : (x1 + x2) / 2) - (monoWidth(m.note, 12.5) + 14) / 2}
                    y={y + (m.gate ? -10 : 20) - 14}
                    width={monoWidth(m.note, 12.5) + 14}
                    height={19}
                    rx={4}
                    className="fill-surface-1"
                  />
                ) : null}
                {m.note ? (
                  <text
                    x={m.gate ? mid : (x1 + x2) / 2}
                    y={y + (m.gate ? -10 : 20)}
                    textAnchor="middle"
                    className="fill-muted-foreground font-mono"
                    style={{ fontSize: 12.5 }}
                  >
                    {m.note}
                  </text>
                ) : null}
              </g>
              <g transform={`translate(${sx} ${y})`}>
                <g className={`msm-h-dot msm-h-d${i}`}>
                  <circle cx={0} cy={0} r={9} className="fill-primary/20" />
                  <circle cx={0} cy={0} r={4.5} className="fill-primary" />
                </g>
              </g>
            </g>
          );
        })}
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 7. The address swap                                                 */
/* ------------------------------------------------------------------ */

interface SwapSlot {
  title: string;
  held: string;
  accent: DiagramAccent;
  filled: boolean;
}

const SWAP_FRAMES: readonly {
  step: number;
  title: string;
  slots: readonly SwapSlot[];
  caption: readonly string[];
}[] = [
  {
    step: 1,
    title: "Studio joins",
    slots: [
      { title: "Server address", held: "held by Mac mini", accent: "amber", filled: true },
      { title: "Temporary address", held: "held by Mac Studio", accent: "cyan", filled: true },
      { title: "Parking address", held: "free", accent: "muted", filled: false },
    ],
    caption: ["Studio joins on a temporary", "address, mini still serves"],
  },
  {
    step: 2,
    title: "Mini steps aside",
    slots: [
      { title: "Server address", held: "free for a moment", accent: "amber", filled: false },
      { title: "Temporary address", held: "held by Mac Studio", accent: "cyan", filled: true },
      { title: "Parking address", held: "held by Mac mini", accent: "muted", filled: true },
    ],
    caption: ["Mini moves to a parking", "address, renewed first"],
  },
  {
    step: 3,
    title: "Studio takes over",
    slots: [
      { title: "Server address", held: "held by Mac Studio", accent: "amber", filled: true },
      { title: "Temporary address", held: "free", accent: "cyan", filled: false },
      { title: "Parking address", held: "held by Mac mini", accent: "muted", filled: true },
    ],
    caption: ["Studio takes the server", "address, nothing else is told"],
  },
] as const;

const SWAP_W = 260;
const SWAP_X = (i: number) => 20 + i * 290;

const SWAP_CSS = [
  ...SWAP_FRAMES.map((_, i) => litFrames(`msm-w-f${i}`, 4 + i * 30, 0.3)),
  `${MOTION_OK} {`,
  ...SWAP_FRAMES.map(
    (_, i) => `.msm-w-f${i} { animation: msm-w-f${i} 14s ease-in-out infinite; }`
  ),
  `}`,
].join("\n");

/**
 * Three frames of the same three addresses and who holds each. At no
 * point do two Macs hold the server address, and the house never has to
 * be told, because the address itself never changes.
 */
export function AddressSwapFramesDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The address swap in three frames. The Studio starts on a temporary address, the mini moves to a parking address (renewed first), and then the Studio takes the server address. At no point do two Macs hold the server address at once."
      }
    >
      <EditorialFrame
        id="msm-swap"
        w={880}
        h={490}
        eyebrow="The Address Swap"
        chips={[
          { label: "3 frames", accent: "primary" },
          { label: "never two holders", accent: "red" },
        ]}
        footerRight="No real addresses shown"
      >
        <MotionStyle css={SWAP_CSS} />

        {SWAP_FRAMES.map((f, i) => {
          const x = SWAP_X(i);
          return (
            <g key={f.step} className={`msm-w-f${i}`}>
              <StepBadge cx={x + 14} cy={86} n={f.step} accent="primary" />
              <text
                x={x + 36}
                y={92}
                className="fill-foreground font-heading font-semibold"
                style={{ fontSize: 17 }}
              >
                {f.title}
              </text>
              {f.slots.map((s, j) => (
                <NodePanel
                  key={s.title}
                  x={x}
                  y={116 + j * 70}
                  w={SWAP_W}
                  h={58}
                  accent={s.accent}
                  emphasis={s.filled && s.accent === "amber"}
                  variant={s.filled ? "solid" : "dashed"}
                  title={s.title}
                  sub={[s.held]}
                  titleSize={17}
                  subSize={12.5}
                />
              ))}
              {f.caption.map((line, k) => (
                <text
                  key={line}
                  x={x + SWAP_W / 2}
                  y={350 + k * 18}
                  textAnchor="middle"
                  className="fill-muted-foreground font-mono"
                  style={{ fontSize: 12.5 }}
                >
                  {line}
                </text>
              ))}
              {i < SWAP_FRAMES.length - 1 && (
                <FlowLine
                  id="msm-swap"
                  d={`M${x + SWAP_W + 3},215 L${x + 288},215`}
                  accent="amber"
                  width={2}
                />
              )}
            </g>
          );
        })}

        <NodePanel
          x={20}
          y={392}
          w={840}
          h={58}
          accent="emerald"
          emphasis
          align="left"
          title="The house never changes"
          sub={["every device keeps asking the same server address, so none of them is told about the move"]}
          titleSize={17}
          subSize={12.5}
        />
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 8. Plan versus reality                                              */
/* ------------------------------------------------------------------ */

const PVR_ROWS: readonly {
  plan: { title: string; sub: string };
  real: { title: string; sub: string };
  tag: string;
  accent: DiagramAccent;
  dashed?: boolean;
}[] = [
  {
    plan: { title: "A finished runbook", sub: "written six weeks before delivery" },
    real: { title: "Drift check on delivery day", sub: "21 jobs now, Tailscale was missing" },
    tag: "drift",
    accent: "amber",
  },
  {
    plan: { title: "Clone night: about 1 hour", sub: "planned for 1 AM" },
    real: { title: "Networking trouble, restarts", sub: "began 21:12, transfer under an hour" },
    tag: "longer",
    accent: "amber",
  },
  {
    plan: { title: "Days in between", sub: "Studio as desktop, mini serves" },
    real: { title: "Cutover the same night", sub: "owner steps done by hand, out of order" },
    tag: "skipped",
    accent: "amber",
  },
  {
    plan: { title: "Cutover: 20 to 30 minutes", sub: "downtime, steps in script order" },
    real: { title: "Two HOLDs, one script fix", sub: "00:19 and 00:31, freeze ran 00:32" },
    tag: "holds",
    accent: "red",
  },
  {
    plan: { title: "Soak: two weeks", sub: "mini on and disabled, as rollback" },
    real: { title: "Soak cancelled at 10:16", sub: "mini to be reset and sold" },
    tag: "cancelled",
    accent: "muted",
    dashed: true,
  },
  {
    plan: { title: "Verify checklist", sub: "scripted checks, then manual ones" },
    real: { title: "9 of 9 checks passed", sub: "10:09, then the manual checks" },
    tag: "passed",
    accent: "emerald",
  },
];

const PVR_Y = (i: number) => 100 + i * 70;

const PVR_CSS = [
  ...PVR_ROWS.map((_, i) => litFrames(`msm-p-r${i}`, 3 + i * 13, 0.28)),
  `${MOTION_OK} {`,
  ...PVR_ROWS.map(
    (_, i) => `.msm-p-r${i} { animation: msm-p-r${i} 16s ease-in-out infinite; }`
  ),
  `}`,
].join("\n");

/**
 * Two tracks side by side, aligned by stage. The plan on the left is the
 * October design; the right is what the log shows for November 27 and 28.
 * The tag in the gutter says how reality moved.
 */
export function PlanVersusRealityDiagram({ caption }: DiagramProps) {
  const lx = 24;
  const lw = 340;
  const rx = 500;
  const rw = 356;
  const midX = (lx + lw + rx) / 2;
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The October plan on the left, the migration log for November 27 and 28 on the right. Reality ran longer on clone night, skipped the days in between, hit two HOLDs at cutover, and cancelled the soak, but the automated verify checks all passed."
      }
    >
      <EditorialFrame
        id="msm-plan"
        w={880}
        h={566}
        eyebrow="Plan Versus What Happened"
        chips={[
          { label: "6 stages", accent: "primary" },
          { label: "2 HOLDs", accent: "red" },
        ]}
        footerRight="Times are Eastern"
      >
        <MotionStyle css={PVR_CSS} />
        <SectionLabel x={lx} y={84} label="Planned in October" accent="muted" />
        <SectionLabel x={rx} y={84} label="Nov 27 and 28, from the log" accent="amber" />

        {PVR_ROWS.map((r, i) => {
          const y = PVR_Y(i);
          const chipW = monoWidth(r.tag, 11.5) + 18;
          const cy = y + 31;
          return (
            <g key={r.tag} className={`msm-p-r${i}`}>
              <NodePanel
                x={lx}
                y={y}
                w={lw}
                h={62}
                accent="muted"
                align="left"
                title={r.plan.title}
                sub={[r.plan.sub]}
                titleSize={17}
                subSize={12.5}
              />
              <FlowLine
                id="msm-plan"
                d={`M${lx + lw},${cy} L${midX - chipW / 2 - 5},${cy}`}
                accent={r.accent}
                arrow={false}
              />
              <Chip
                x={midX - chipW / 2}
                y={cy - 11.5}
                label={r.tag}
                accent={r.accent}
                filled
                fontSize={11.5}
              />
              <FlowLine
                id="msm-plan"
                d={`M${midX + chipW / 2 + 5},${cy} L${rx - 2},${cy}`}
                accent={r.accent}
              />
              <NodePanel
                x={rx}
                y={y}
                w={rw}
                h={62}
                accent={r.accent}
                emphasis={r.accent === "red"}
                variant={r.dashed ? "dashed" : "solid"}
                align="left"
                title={r.real.title}
                sub={[r.real.sub]}
                titleSize={17}
                subSize={12.5}
              />
            </g>
          );
        })}
      </EditorialFrame>
    </DiagramLightbox>
  );
}
