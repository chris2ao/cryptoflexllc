import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Tailwind writes --font-mono on :root, where it points to --font-mono-var.
 * next/font only defines --font-mono-var on <body>, so on :root the value is
 * invalid and var(--font-mono) makes code inherit the body serif. The font-mono
 * utility names --font-mono-var directly, which resolves inside <body>.
 */
const css = readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8");

const CODE_SELECTORS = ["code, kbd, samp, pre", ".prose pre", ".prose :not(pre) > code"];

/** A rule's declarations, from its first definition at the start of a line. */
function declarations(selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = new RegExp(`^[ \\t]*${escaped} \\{([^}]*)\\}`, "m").exec(css);
  if (!match) throw new Error(`missing rule ${selector}`);
  return match[1];
}

describe("code font CSS", () => {
  it.each(CODE_SELECTORS)("%s uses the loaded code font", (selector) => {
    expect(declarations(selector)).toContain("@apply font-mono;");
    expect(declarations(selector)).not.toContain("var(--font-mono)");
  });
});
