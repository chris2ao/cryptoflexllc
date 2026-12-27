import { DiagramLightbox } from "./diagram-lightbox";

import { EditorialFrame, NodePanel, FlowLine, SectionLabel } from "./diagram-editorial";

import { MotionStyle, Pulse, lit, travel, motionCss } from "./diagram-hermes-deployment-motion";

interface DiagramProps {
  caption?: string;
}

const OPTIONS = [
  {
    title: "Higher reasoning effort: xhigh",
    sub: "outside results are mixed, none used my files",
    verdict: "Not now",
    accent: "muted",
  },
  {
    title: "8-bit Muse instead of 6-bit",
    sub: "should fit, but I found no coding-agent test",
    verdict: "Dropped",
    accent: "muted",
  },
  {
    title: "Unedited Qwen4 at 6-bit",
    sub: "my Dec 14 test: tied with the edited one, 10 of 10",
    verdict: "No",
    accent: "muted",
  },
  {
    title: "Newer edited builds of Muse",
    sub: "one user's 4-bit test: popular was not better",
    verdict: "Keep mine",
    accent: "muted",
  },
  {
    title: "Swift-Qwen4, trained to think less",
    sub: "tests of its unedited version disagree",
    verdict: "No",
    accent: "muted",
  },
  {
    title: "Splash 1.9.2, the newer engine",
    sub: "one tester saw faster writing, my 6-bit is untested",
    verdict: "Do this first",
    accent: "emerald",
  },
] as const;

const ROW_Y = 86;
const ROW_STEP = 68;
const ROW_H = 58;

const GATE_CSS = motionCss(14, [
  ...OPTIONS.flatMap((_, i) => [
    lit(`mqu-o${i}`, 4 + i * 11, 0.3),
    travel(`mqu-t${i}`, 7 + i * 11, 56),
    lit(`mqu-v${i}`, 11 + i * 11, 0.3),
  ]),
  travel("mqu-down", 73, 0, 38),
  lit("mqu-todo", 78, 0.3),
  lit("mqu-later", 84, 0.3),
]);

export function MuseUpgradeOptionsDiagram({ caption }: DiagramProps) {
  const lastBottom = ROW_Y + 5 * ROW_STEP + ROW_H;
  const todoY = lastBottom + 38;

  return (
    <DiagramLightbox
      caption={
        caption ??
        "Six of the options I checked on Dec 27. Only the Splash upgrade went on the to-do list to be done first, and it is not done yet. A trial of Muse at xhigh may follow it."
      }
    >
      <EditorialFrame
        id="mqu-gate"
        w={880}
        h={todoY + 76 + 50}
        eyebrow="Could The Setup Be Better?"
        chips={[{ label: "Researched Dec 27", accent: "cyan" }]}
        footerRight="One change at a time"
      >
        <MotionStyle css={GATE_CSS} />

        <SectionLabel x={20} y={72} label="Option" accent="cyan" fontSize={13} />
        <SectionLabel x={676} y={72} label="Decision" accent="amber" fontSize={13} />

        {OPTIONS.map((o, i) => {
          const y = ROW_Y + i * ROW_STEP;
          const mid = y + ROW_H / 2;
          const go = o.accent === "emerald";
          return (
            <g key={o.title}>
              <g className={`mqu-o${i}`}>
                <NodePanel x={20} y={y} w={600} h={ROW_H} accent={go ? "emerald" : "cyan"} align="left" emphasis={go} title={o.title} titleSize={18} sub={[o.sub]} subSize={14} />
              </g>
              <FlowLine id="mqu-gate" d={`M620,${mid} L676,${mid}`} accent={go ? "emerald" : "muted"} width={2} />
              <g className={`mqu-v${i}`}>
                <rect x={676} y={y} width={184} height={ROW_H} rx={10} className={go ? "fill-surface-2 stroke-emerald-500" : "fill-surface-2/80 stroke-amber-500/60"} strokeWidth={go ? 2.5 : 1.5} />
                <text x={768} y={mid + 6} textAnchor="middle" className={go ? "fill-success font-heading font-semibold" : "fill-foreground font-heading font-semibold"} style={{ fontSize: 18 }}>
                  {o.verdict}
                </text>
              </g>
              <Pulse x={620} y={mid} cls={`mqu-t${i}`} accent={go ? "emerald" : "amber"} />
            </g>
          );
        })}

        <FlowLine id="mqu-gate" d={`M768,${lastBottom} L768,${todoY}`} accent="emerald" width={2.5} />

        <g className="mqu-todo">
          <NodePanel x={480} y={todoY} w={380} h={76} accent="emerald" emphasis title="To-do: upgrade to Splash 1.9.2" titleSize={18} sub={["on the list, not done yet"]} subSize={14} />
        </g>
        <FlowLine id="mqu-gate" d={`M480,${todoY + 38} L400,${todoY + 38}`} accent="muted" dashed width={2} />
        <text x={440} y={todoY + 28} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 13 }}>
          then
        </text>
        <g className="mqu-later">
          <NodePanel x={20} y={todoY} w={380} h={76} accent="muted" variant="dashed" title="Perhaps: try Muse at xhigh" titleSize={18} sub={["planned, not done"]} subSize={14} />
        </g>

        <Pulse x={768} y={lastBottom} cls="mqu-down" accent="emerald" />
      </EditorialFrame>
    </DiagramLightbox>
  );
}
