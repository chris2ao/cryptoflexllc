/**
 * Shared motion helpers for the Mac mini to Mac Studio migration diagrams.
 * Each diagram animates with CSS keyframes in its own <style> element (no
 * JS timers). Base styles are the finished, fully lit diagram; animation
 * rules are only attached when the reader has not asked for reduced
 * motion, so screenshots, RSS and reduced-motion readers see the final
 * state. Class and keyframe names are global, so every diagram passes a
 * unique prefix.
 */

export const MOTION_OK = "@media (prefers-reduced-motion: no-preference)";

/** Hold dim, light up at `at` percent of the cycle, stay lit, fade back. */
export function litFrames(name: string, at: number, lo: number): string {
  const before = Math.max(at - 2, 0);
  return `@keyframes ${name} { 0%,${before}% { opacity: ${lo}; } ${at + 3}%,94% { opacity: 1; } 100% { opacity: ${lo}; } }`;
}

/** A bar that grows from its left edge to full width at `at` percent. */
export function growFrames(name: string, at: number): string {
  return `@keyframes ${name} { 0%,${at}% { transform: scaleX(0.001); } ${at + 8}%,94% { transform: scaleX(1); } 100% { transform: scaleX(0.001); } }`;
}

/** A pulse that appears at `at`, travels (dx, dy) over 5 percent, then vanishes. */
export function travelFrames(name: string, at: number, dx: number, dy = 0): string {
  return `@keyframes ${name} { 0%,${at}% { transform: translate(0px,0px); opacity: 0; } ${at + 0.6}% { transform: translate(0px,0px); opacity: 1; } ${at + 5}% { transform: translate(${dx}px,${dy}px); opacity: 1; } ${at + 5.6}%,100% { transform: translate(${dx}px,${dy}px); opacity: 0; } }`;
}

export function MotionStyle({ css }: { css: string }) {
  return <style>{css}</style>;
}
