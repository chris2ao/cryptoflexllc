/**
 * Motion kit for the Hermes Deployment diagrams. Builds on the shared
 * keyframe helpers in diagrams-mac-studio-motion.tsx. Base styles are the
 * finished, fully lit diagram; every animation rule lives inside the
 * prefers-reduced-motion media query, so screenshots, RSS and
 * reduced-motion readers see the final state. Keyframe names are global,
 * so each diagram passes a unique prefix.
 */

import {
  MOTION_OK,
  MotionStyle,
  litFrames,
  growFrames,
  travelFrames,
} from "./diagrams-mac-studio-motion";

export { MotionStyle };

export interface Anim {
  name: string;
  frames: string;
  /** Extra static declarations attached to the class (transform origin etc). */
  extra?: string;
  /** Opacity of the element when it is not being animated. Defaults to 1. */
  base?: string;
}

/** Hold dim, light up at `at` percent, stay lit, fade back near the loop end. */
export function lit(name: string, at: number, lo = 0.28): Anim {
  return { name, frames: litFrames(name, at, lo) };
}

/** A bar segment that grows from its left edge at `at` percent. */
export function grow(name: string, at: number): Anim {
  return {
    name,
    frames: growFrames(name, at),
    extra: "transform-box: fill-box; transform-origin: 0% 50%;",
  };
}

/** A pulse that appears at `at`, travels (dx, dy) over 5 percent, then vanishes. */
export function travel(name: string, at: number, dx: number, dy = 0): Anim {
  return { name, frames: travelFrames(name, at, dx, dy), base: "opacity: 0;" };
}

/** Invisible until `from`, visible until `to`, then gone again. */
export function showBetween(name: string, from: number, to: number): Anim {
  const a = Math.max(from - 1.5, 0);
  return {
    name,
    frames: `@keyframes ${name} { 0%,${a}% { opacity: 0; } ${from + 1.5}%,${to}% { opacity: 1; } ${to + 2}%,100% { opacity: 0; } }`,
  };
}

/** Full strength until `at`, then dims to `lo` for the rest of the loop. */
export function dimAfter(name: string, at: number, lo = 0.3): Anim {
  return {
    name,
    frames: `@keyframes ${name} { 0%,${at}% { opacity: 1; } ${at + 3}%,94% { opacity: ${lo}; } 100% { opacity: 1; } }`,
  };
}

/** A brief flash: invisible, up to full at `at`, off again after `len` percent. */
export function flash(name: string, at: number, len = 10): Anim {
  return {
    name,
    frames: `@keyframes ${name} { 0%,${at}% { opacity: 0; } ${at + 1.5}%,${at + len}% { opacity: 1; } ${at + len + 2}%,100% { opacity: 0; } }`,
    base: "opacity: 0;",
  };
}

/** A highlight that sweeps horizontally by dx between `at` and `at + len`. */
export function sweep(name: string, at: number, len: number, dx: number): Anim {
  return {
    name,
    frames: `@keyframes ${name} { 0%,${at}% { transform: translateX(0px); opacity: 0; } ${at + 1}% { transform: translateX(0px); opacity: 1; } ${at + len}% { transform: translateX(${dx}px); opacity: 1; } ${at + len + 1.5}%,100% { transform: translateX(${dx}px); opacity: 0; } }`,
    base: "opacity: 0;",
  };
}

/** Assemble one stylesheet: keyframes, static bases, and the motion-gated rules. */
export function motionCss(dur: number, anims: Anim[]): string {
  const bases = anims
    .filter((a) => a.base)
    .map((a) => `.${a.name} { ${a.base} }`);
  return [
    ...anims.map((a) => a.frames),
    ...bases,
    `${MOTION_OK} {`,
    ...anims.map(
      (a) => `.${a.name} { ${a.extra ?? ""} animation: ${a.name} ${dur}s linear infinite; }`
    ),
    `}`,
  ].join("\n");
}

type PulseAccent = "cyan" | "amber" | "emerald" | "violet" | "red" | "primary";

const PULSE_HALO: Record<PulseAccent, string> = {
  cyan: "fill-cyan-500/20",
  amber: "fill-amber-500/20",
  emerald: "fill-emerald-500/20",
  violet: "fill-violet-500/20",
  red: "fill-red-500/20",
  primary: "fill-primary/20",
};

const PULSE_CORE: Record<PulseAccent, string> = {
  cyan: "fill-cyan-500",
  amber: "fill-amber-500",
  emerald: "fill-emerald-500",
  violet: "fill-violet-500",
  red: "fill-red-500",
  primary: "fill-primary",
};

/** A glowing dot positioned at (x, y); animate it with a travel() class. */
export function Pulse({
  x,
  y,
  cls,
  accent = "cyan",
  r = 4.5,
}: {
  x: number;
  y: number;
  cls: string;
  accent?: PulseAccent;
  r?: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={cls} style={{ opacity: 0 }}>
        <circle cx={0} cy={0} r={r * 2} className={PULSE_HALO[accent]} />
        <circle cx={0} cy={0} r={r} className={PULSE_CORE[accent]} />
      </g>
    </g>
  );
}

/** Baseline of a NodePanel title (same math NodePanel uses). */
export function titleBaseline(y: number, h: number, titleSize: number): number {
  return y + (h - (titleSize + 6)) / 2 + titleSize;
}
