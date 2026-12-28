import { DiagramLightbox } from "./diagram-lightbox";
import { EditorialFrame, NodePanel, FlowLine, Chip, elbowPath } from "./diagram-editorial";
import { MotionStyle, motionCss, type Anim } from "./diagram-hermes-deployment-motion";

interface DiagramProps {
  caption?: string;
}

const PLACES = [
  { y: 66, title: "Your last chat", sub: "your words go into it" },
  { y: 142, title: "A running job", sub: "a note: “He sees it at his next step”" },
  { y: 218, title: "A job finished in the last 24 hours", sub: "goes on with the memory of that run" },
  { y: 294, title: "A new chat", sub: "starts from your words" },
] as const;

const ROW_H = 64;
const BUS_X = 336;
const FIELD_Y = 212;
const PILL_X = 160;
const SLOT_X = 796;
/** Percent of the loop that each of the five cases gets. */
const STEP = 20;

function frames(name: string, stops: [string, string][]): string {
  return `@keyframes ${name} { ${stops.map(([at, css]) => `${at} { ${css} }`).join(" ")} }`;
}

/** Full strength during its own turn (and at the loop ends), dim otherwise. */
function turn(name: string, i: number): Anim {
  const from = i * STEP;
  const to = from + STEP;
  const stops: [string, string][] = [];
  if (from > 0) stops.push([`0%,${from}%`, "opacity: 0.35;"]);
  stops.push([`${from + 2}%,${to - 2}%`, "opacity: 1;"]);
  if (to < 100) stops.push([`${to}%,100%`, "opacity: 0.35;"]);
  else stops.push(["100%", "opacity: 0.35;"]);
  return { name, frames: frames(name, stops) };
}

/** One message: it leaves the field four times, and on the fifth turn it stays. */
function slide(name: string): Anim {
  const bus = BUS_X - PILL_X;
  const end = SLOT_X - PILL_X;
  const at = (x: number, y: number, o: number) => `opacity: ${o}; transform: translate(${x}px, ${y}px);`;
  const stops: [string, string][] = [];
  PLACES.forEach((p, i) => {
    const from = i * STEP;
    const dy = p.y + ROW_H / 2 - FIELD_Y;
    stops.push(
      [`${from + 2}%`, at(0, 0, 1)],
      [`${from + 7}%`, at(bus, 0, 1)],
      [`${from + 10}%`, at(bus, dy, 1)],
      [`${from + 14}%,${from + 17}%`, at(end, dy, 1)],
      [`${from + 18}%`, at(end, dy, 0)],
      [`${from + 19}%`, at(0, 0, 0)],
    );
  });
  stops.push(["0%", at(0, 0, 1)], [`${PLACES.length * STEP + 2}%,100%`, at(0, 0, 1)]);
  return { name, frames: frames(name, stops) };
}

const CSS = motionCss(17, [
  ...PLACES.map((_, i) => turn(`nsw-p${i}`, i)),
  turn("nsw-closed", 4),
  slide("nsw-msg"),
]);

function Pill() {
  return (
    <g className="nsw-msg">
      <rect x={PILL_X - 54} y={FIELD_Y - 15} width={108} height={30} rx={15} className="fill-surface-2 stroke-primary" strokeWidth="1.5" />
      <text x={PILL_X} y={FIELD_Y + 5} textAnchor="middle" className="fill-foreground font-mono" style={{ fontSize: 13.5 }}>
        your words
      </text>
    </g>
  );
}

export function WhereYourWordsGoDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The line above the chat field says where your words will go before you send them. There are four places. While a question is open in the chat, nothing is sent there, so typed words cannot approve anything."
      }
    >
      <EditorialFrame
        id="nsd-words"
        w={880}
        h={506}
        eyebrow="Where Your Words Go"
        chips={[{ label: "Four places", accent: "cyan" }]}
        footerRight="Nothing typed here approves"
      >
        <MotionStyle css={CSS} />

        {/* The chat field */}
        <rect x={20} y={126} width={280} height={172} rx={10} className="fill-surface-2/80 stroke-primary" strokeWidth="2" />
        <text x={PILL_X} y={155} textAnchor="middle" className="fill-foreground font-heading font-semibold" style={{ fontSize: 18 }}>
          The chat field
        </text>
        <text x={PILL_X} y={178} textAnchor="middle" className="fill-primary font-mono" style={{ fontSize: 13 }}>
          a line above says where
        </text>
        <rect x={40} y={FIELD_Y - 22} width={240} height={44} rx={8} className="fill-surface-1 stroke-primary/40" />
        <text x={PILL_X} y={262} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 13 }}>
          chats with Dave, Sgt,
        </text>
        <text x={PILL_X} y={281} textAnchor="middle" className="fill-muted-foreground font-mono" style={{ fontSize: 13 }}>
          Betty or the Colonel
        </text>

        {/* Bus to the four places */}
        <path d={`M300,${FIELD_Y} L${BUS_X},${FIELD_Y}`} className="stroke-primary/70" strokeWidth="2" fill="none" />
        <path d={`M${BUS_X},${PLACES[0].y + ROW_H / 2} L${BUS_X},${PLACES[3].y + ROW_H / 2}`} className="stroke-primary/70" strokeWidth="2" fill="none" />
        {PLACES.map((p) => (
          <FlowLine key={p.title} id="nsd-words" d={elbowPath(BUS_X, p.y + ROW_H / 2, 372, p.y + ROW_H / 2, "h")} accent="primary" width={2} />
        ))}

        {PLACES.map((p, i) => (
          <g key={p.title} className={`nsw-p${i}`}>
            <NodePanel x={372} y={p.y} w={488} h={ROW_H} accent="cyan" align="left" title={p.title} titleSize={17} sub={[p.sub]} subSize={13.5} />
          </g>
        ))}

        {/* The closed case */}
        <g className="nsw-closed">
          <path d={`M${PILL_X},298 L${PILL_X},374`} className="stroke-red-500" strokeWidth="2.5" strokeDasharray="6 5" fill="none" />
          <path d={`M${PILL_X - 18},374 L${PILL_X + 18},374`} className="stroke-red-500" strokeWidth="5" fill="none" />
          <rect x={20} y={378} width={840} height={72} rx={10} className="fill-surface-2/80 stroke-red-500" strokeWidth="2" />
          <rect x={20} y={378} width={840} height={72} rx={10} className="fill-red-500/[0.08]" />
          <text x={42} y={408} className="fill-foreground font-heading font-semibold" style={{ fontSize: 18 }}>
            While a question is open in the chat
          </text>
          <text x={42} y={433} className="fill-destructive font-mono font-semibold" style={{ fontSize: 14 }}>
            nothing is sent, so typed words can&apos;t approve anything
          </text>
          <Chip x={838} y={402} label="Closed" accent="red" anchor="end" fontSize={13} />
        </g>

        <Pill />
      </EditorialFrame>
    </DiagramLightbox>
  );
}
