/**
 * Shared helpers for editorial diagrams that need dashed group boxes
 * (Mermaid-style subgraphs), merge-then-split funnels, and rounded
 * orthogonal polylines. Lives in a diagram-*.tsx (singular) module so the
 * diagrams-*.tsx files export nothing but rendered diagrams.
 */

import { DIAGRAM_ACCENTS, FlowLine, StepBadge, type DiagramAccent } from "./diagram-editorial";

interface GroupBoxProps {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  accent?: DiagramAccent;
  /** Optional numbered badge shown before the label. */
  badge?: string | number;
  labelSize?: number;
}

/** Dashed group container with a mono label, in the source casing. */
export function GroupBox({
  x,
  y,
  w,
  h,
  label,
  accent = "muted",
  badge,
  labelSize = 12.5,
}: GroupBoxProps) {
  const a = DIAGRAM_ACCENTS[accent];
  const labelX = badge === undefined ? x + 16 : x + 48;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={12}
        className={`fill-foreground/[0.02] ${a.strokeSoft}`}
        strokeWidth={1.25}
        strokeDasharray="6 5"
      />
      {badge !== undefined && <StepBadge cx={x + 27} cy={y + 20} n={badge} accent={accent} />}
      <text
        x={labelX}
        y={y + 24}
        className={`${a.text} font-mono font-semibold`}
        style={{ fontSize: labelSize }}
      >
        {label}
      </text>
    </g>
  );
}

/** Rounded orthogonal polyline through the given points. */
export function orthoPath(points: [number, number][], radius = 8): string {
  if (points.length < 2) return "";
  const parts = [`M${points[0][0]},${points[0][1]}`];
  for (let i = 1; i < points.length - 1; i += 1) {
    const [px, py] = points[i - 1];
    const [cx, cy] = points[i];
    const [nx, ny] = points[i + 1];
    const inLen = Math.abs(cx - px) + Math.abs(cy - py);
    const outLen = Math.abs(nx - cx) + Math.abs(ny - cy);
    const r = Math.min(radius, inLen / 2, outLen / 2);
    const inDx = Math.sign(cx - px);
    const inDy = Math.sign(cy - py);
    const outDx = Math.sign(nx - cx);
    const outDy = Math.sign(ny - cy);
    parts.push(`L${cx - inDx * r},${cy - inDy * r}`);
    parts.push(`Q${cx},${cy} ${cx + outDx * r},${cy + outDy * r}`);
  }
  const last = points[points.length - 1];
  parts.push(`L${last[0]},${last[1]}`);
  return parts.join(" ");
}

interface FunnelProps {
  id: string;
  /** X positions where the source connectors leave, all at `y1`. */
  fromXs: number[];
  y1: number;
  /** X positions where the arrowed stubs land, all at `y2`. */
  toXs: number[];
  y2: number;
  trunkX: number;
  /** Y of the merge bar (ignored when there is one aligned source). */
  yMerge: number;
  /** Y of the split bar (ignored when there is one aligned target). */
  ySplit: number;
  accent?: DiagramAccent;
}

/**
 * Merge-then-split funnel for all-to-all edges: sources join one bar,
 * a single trunk carries the flow, and a second bar fans out to targets
 * with arrowed stubs. Never draws a diagonal.
 */
export function Funnel({
  id,
  fromXs,
  y1,
  toXs,
  y2,
  trunkX,
  yMerge,
  ySplit,
  accent = "muted",
}: FunnelProps) {
  const singleSource = fromXs.length === 1 && fromXs[0] === trunkX;
  const singleTarget = toXs.length === 1 && toXs[0] === trunkX;
  const trunkTop = singleSource ? y1 : yMerge;
  const trunkBottom = singleTarget ? y2 : ySplit;
  const bar = (xs: number[], y: number) =>
    `M${Math.min(...xs, trunkX)},${y} L${Math.max(...xs, trunkX)},${y}`;
  return (
    <g>
      {!singleSource && (
        <>
          {fromXs.map((x) => (
            <FlowLine
              key={`from-${x}`}
              id={id}
              d={`M${x},${y1} L${x},${yMerge}`}
              accent={accent}
              arrow={false}
            />
          ))}
          <FlowLine id={id} d={bar(fromXs, yMerge)} accent={accent} arrow={false} />
        </>
      )}
      <FlowLine
        id={id}
        d={`M${trunkX},${trunkTop} L${trunkX},${trunkBottom}`}
        accent={accent}
        arrow={singleTarget}
      />
      {!singleTarget && (
        <>
          <FlowLine id={id} d={bar(toXs, ySplit)} accent={accent} arrow={false} />
          {toXs.map((x) => (
            <FlowLine key={`to-${x}`} id={id} d={`M${x},${ySplit} L${x},${y2}`} accent={accent} />
          ))}
        </>
      )}
    </g>
  );
}
