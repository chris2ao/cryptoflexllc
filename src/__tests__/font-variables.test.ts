import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Tailwind writes --font-heading, --font-body and --font-mono on :root, and
 * each one points to a variable that next/font defines. A custom property is
 * worked out on the element that declares it, so next/font's variables have to
 * be on <html>. On <body> the three come out empty, and headings, labels and
 * code all inherit the body serif (CLAUD-1208, CLAUD-1211).
 */
const read = (file: string) => readFileSync(join(process.cwd(), file), "utf8");

const layout = read("src/app/layout.tsx");
const fonts = read("src/fonts/index.ts");
const css = read("src/app/globals.css");

const fontNames = [...fonts.matchAll(/export const (\w+) = localFont/g)].map((m) => m[1]);
const fontVariables = [...fonts.matchAll(/variable: "(--[\w-]+)"/g)].map((m) => m[1]);

describe("site font variables", () => {
  it("finds the three site fonts", () => {
    expect(fontNames).toHaveLength(3);
    expect(fontVariables).toHaveLength(3);
  });

  it.each(fontNames)("%s is attached to <html>, not to <body>", (name) => {
    const htmlTag = /<html\s[^>]*>/.exec(layout)?.[0];
    const bodyTag = /<body\s[^>]*>/.exec(layout)?.[0];
    expect(htmlTag).toContain(`${name}.variable`);
    expect(bodyTag).not.toContain(`${name}.variable`);
  });

  it("every font variable the theme reads is defined by a site font", () => {
    const read = new Set([...css.matchAll(/var\((--font-[\w]+-var)\)/g)].map((m) => m[1]));
    expect([...read].sort()).toEqual([...fontVariables].sort());
  });
});
