import { DiagramLightbox } from "./diagram-lightbox";

import { EditorialFrame, NodePanel, FlowLine, SectionLabel } from "./diagram-editorial";

import { MotionStyle, lit, travel, motionCss } from "./diagram-hermes-deployment-motion";

interface DiagramProps {
  caption?: string;
}

const KEY_CSS = motionCss(16, [
  lit("hnk-dave", 3, 0.35),
  travel("hnk-t1", 8, 62),
  lit("hnk-gate", 13, 0.35),
  travel("hnk-t2", 20, 62),
  lit("hnk-hub", 25, 0.35),
  travel("hnk-t3", 34, 62),
  lit("hnk-cmd", 39, 0.35),
  travel("hnk-t4", 46, 30),
  travel("hnk-t5", 56, 0, 58),
  lit("hnk-read", 61, 0.35),
  travel("hnk-t6", 68, 30),
  lit("hnk-alarm", 73, 0.35),
  lit("hnk-v1", 80, 0.35),
  lit("hnk-v2", 85, 0.35),
]);

type EnvelopeKind = "plain" | "signed" | "empty";

/** A small envelope centred on (x, y): unsigned, signed by the gate, or with nothing in it. */
function Envelope({ x, y, kind }: { x: number; y: number; kind: EnvelopeKind }) {
  const stroke =
    kind === "signed" ? "stroke-emerald-500" : kind === "empty" ? "stroke-amber-500" : "stroke-cyan-500";
  return (
    <g>
      <rect
        x={x - 14}
        y={y - 10}
        width={28}
        height={20}
        rx={2}
        className={`fill-surface-1 ${stroke}`}
        strokeWidth="2"
        strokeDasharray={kind === "empty" ? "4 3" : undefined}
      />
      <path d={`M${x - 14},${y - 10} L${x},${y + 2} L${x + 14},${y - 10}`} className={stroke} strokeWidth="1.5" fill="none" />
      {kind === "signed" && <circle cx={x + 12} cy={y + 8} r={6} className="fill-emerald-500" />}
    </g>
  );
}

export function TheKeyThatWasNotThereDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Dave's sandbox holds no GitHub key. The intended road goes through the key gate, which signs the request. His own command aimed past it with an empty sign-in header, so there was no key to leak. The same line also used the key gate, whose address the nightly rules did not know. They read a key's name next to a strange address as a leak, raised the alarm and paused him."
      }
    >
      <EditorialFrame
        id="hnr-key"
        w={880}
        h={636}
        eyebrow="The Key That Was Not There"
        chips={[{ label: "Dec 31 and Jan 1", accent: "amber" }]}
        footerRight="Two layers, each covering the other"
      >
        <MotionStyle css={KEY_CSS} />

        <SectionLabel x={20} y={74} label="Layer 1: the key gate" accent="emerald" />

        <g className="hnk-dave">
          <NodePanel x={20} y={90} w={200} h={232} accent="violet" title="Dave's sandbox" titleSize={18} sub={["holds no", "GitHub key"]} subSize={14} />
        </g>
        <g className="hnk-gate">
          <NodePanel x={310} y={90} w={260} h={94} accent="emerald" emphasis title="Key gate" titleSize={18} sub={["signs on the way out,", "Dave never sees the key"]} subSize={13} />
        </g>
        <g className="hnk-cmd">
          <NodePanel x={310} y={212} w={260} h={110} accent="amber" terminal title="His own command" titleSize={17} sub={["names $GH_TOKEN (empty),", "clones by the gate"]} subSize={13} />
        </g>
        <g className="hnk-hub">
          <NodePanel x={660} y={90} w={200} h={232} accent="muted" title="GitHub" titleSize={20} />
        </g>

        <FlowLine id="hnr-key" d="M220,137 L310,137" accent="emerald" width={2} />
        <FlowLine id="hnr-key" d="M570,137 L660,137" accent="emerald" width={2} />
        <FlowLine id="hnr-key" d="M220,267 L310,267" accent="amber" width={2} dashed />
        <FlowLine id="hnr-key" d="M570,267 L636,267" accent="amber" width={2} dashed arrow={false} />

        <text x={265} y={126} textAnchor="middle" className="fill-success font-mono font-semibold" style={{ fontSize: 13 }}>
          intended
        </text>
        <text x={615} y={126} textAnchor="middle" className="fill-success font-mono font-semibold" style={{ fontSize: 13 }}>
          signed
        </text>
        <text x={265} y={240} textAnchor="middle" className="fill-warning font-mono font-semibold" style={{ fontSize: 13 }}>
          tried to
        </text>
        <text x={265} y={256} textAnchor="middle" className="fill-warning font-mono font-semibold" style={{ fontSize: 13 }}>
          go round
        </text>
        <text x={612} y={256} textAnchor="middle" className="fill-warning font-mono font-semibold" style={{ fontSize: 13 }}>
          no key
        </text>
        <Envelope x={265} y={159} kind="plain" />
        <Envelope x={615} y={159} kind="signed" />
        <Envelope x={265} y={289} kind="empty" />
        <Envelope x={614} y={289} kind="empty" />

        <SectionLabel x={20} y={356} label="Layer 2: the nightly read" accent="cyan" />
        <FlowLine id="hnr-key" d="M440,322 L440,380" accent="cyan" width={2} dashed />
        <text x={454} y={356} className="fill-muted-foreground font-mono" style={{ fontSize: 13 }}>
          read afterwards, once a night
        </text>

        <NodePanel x={20} y={380} w={250} h={100} variant="dashed" accent="muted" title="It does not block" titleSize={17} sub={["it only reads what", "Dave had already tried"]} subSize={13} />
        <g className="hnk-read">
          <NodePanel x={310} y={380} w={260} h={100} accent="cyan" title="Plain rules" titleSize={18} sub={["a key's name next to an", "address they don't know"]} subSize={13} />
        </g>
        <FlowLine id="hnr-key" d="M570,430 L610,430" accent="red" width={2} />
        <g className="hnk-alarm">
          <NodePanel x={610} y={380} w={250} h={100} accent="red" emphasis title="Alarm, 12:32 AM" titleSize={18} sub={["A key was sent off the Mac", "Dave is paused"]} subSize={13} />
        </g>

        <g className="hnk-v1">
          <NodePanel x={20} y={506} w={420} h={52} accent="emerald" title="The gate made it harmless" titleSize={18} />
        </g>
        <g className="hnk-v2">
          <NodePanel x={450} y={506} w={410} h={52} accent="cyan" title="The read made it visible" titleSize={18} />
        </g>
        <text x={440} y={580} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 13 }}>
          Did it run? Dec 31: no, says the Colonel&apos;s report. Jan 1: not checked.
        </text>

        <g className="hnk-t1">
          <Envelope x={234} y={137} kind="plain" />
        </g>
        <g className="hnk-t2">
          <Envelope x={584} y={137} kind="signed" />
        </g>
        <g className="hnk-t3">
          <Envelope x={234} y={267} kind="empty" />
        </g>
        <g className="hnk-t4">
          <Envelope x={584} y={267} kind="empty" />
        </g>
        <circle cx={440} cy={322} r={5} className="hnk-t5 fill-cyan-400" />
        <circle cx={575} cy={430} r={5} className="hnk-t6 fill-red-400" />
      </EditorialFrame>
    </DiagramLightbox>
  );
}
