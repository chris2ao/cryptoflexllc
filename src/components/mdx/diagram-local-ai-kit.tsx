/**
 * Small helpers shared by the two local AI posts' diagrams (who can read
 * local chats, and auto mode for a local harness). They sit on top of
 * diagram-mac-studio-motion.tsx: base styles are the finished diagram, and
 * animation only attaches when the reader has not asked for reduced motion.
 * Keyframe and class names are global, so every diagram passes its own prefix.
 */

import { DIAGRAM_ACCENTS, type DiagramAccent } from "./diagram-editorial";
import { MOTION_OK } from "./diagram-mac-studio-motion";

export interface DiagramProps {
  caption?: string;
}

type Point = [number, number];

/**
 * A pulse that appears at `at` percent, follows `points` (offsets from its
 * start) at an even speed over `span` percent, then vanishes.
 */
export function routeFrames(name: string, at: number, span: number, points: Point[]): string {
  const stops: Point[] = [[0, 0], ...points];
  const legs = points.map(([x, y], i) => Math.abs(x - stops[i][0]) + Math.abs(y - stops[i][1]));
  const total = legs.reduce((sum, leg) => sum + leg, 0);
  const steps = points.map(([x, y], i) => {
    const gone = legs.slice(0, i + 1).reduce((sum, leg) => sum + leg, 0);
    return `${(at + 0.6 + (gone / total) * span).toFixed(2)}% { transform: translate(${x}px,${y}px); opacity: 1; }`;
  });
  const [endX, endY] = points[points.length - 1];
  return [
    `@keyframes ${name} {`,
    `0%,${at}% { transform: translate(0px,0px); opacity: 0; }`,
    `${(at + 0.6).toFixed(2)}% { transform: translate(0px,0px); opacity: 1; }`,
    ...steps,
    `${(at + span + 1.4).toFixed(2)}%,100% { transform: translate(${endX}px,${endY}px); opacity: 0; }`,
    `}`,
  ].join(" ");
}

/** Keyframes plus the rules that attach them. Each name is both class and keyframe. */
export function motionCss(cycle: number, names: string[], frames: string[]): string {
  return [
    ...frames,
    `.lai-dot { opacity: 0; }`,
    `${MOTION_OK} {`,
    ...names.map((name) => `.${name} { animation: ${name} ${cycle}s ease-in-out infinite; }`),
    `}`,
  ].join("\n");
}

const PULSE_HALO = {
  cyan: "fill-cyan-500/25",
  emerald: "fill-emerald-500/25",
  amber: "fill-amber-500/25",
  red: "fill-red-500/25",
  violet: "fill-violet-500/25",
} as const;

interface PulseProps {
  x: number;
  y: number;
  name: string;
  accent: keyof typeof PULSE_HALO;
}

/** The moving dot. Invisible at rest, so a still picture shows no stray dots. */
export function Pulse({ x, y, name, accent }: PulseProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={`lai-dot ${name}`}>
        <circle cx={0} cy={0} r={9} className={PULSE_HALO[accent]} />
        <circle cx={0} cy={0} r={4.5} className={DIAGRAM_ACCENTS[accent].fill} />
      </g>
    </g>
  );
}

interface NoteProps {
  x: number;
  y: number;
  children: string;
  accent?: DiagramAccent;
  size?: number;
  anchor?: "start" | "middle" | "end";
  bold?: boolean;
}

/** One line of mono text. */
export function Note({ x, y, children, accent = "muted", size = 12.5, anchor = "middle", bold = false }: NoteProps) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      className={`${DIAGRAM_ACCENTS[accent].text} font-mono ${bold ? "font-bold" : ""}`}
      style={{ fontSize: size }}
    >
      {children}
    </text>
  );
}
