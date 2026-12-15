import fs from "fs";
import path from "path";
import { describe, it, expect } from "vitest";
import { findExpressionProps } from "../../scripts/check-mdx-expression-props.mjs";

/**
 * Posts are rendered by next-mdx-remote with its default `blockJS: true`, which
 * silently removes every JSX expression attribute (`prop={...}`, `{...spread}`).
 * Only string props (`prop="text"`) survive. Five Mermaid diagrams sat broken in
 * production for months that way (CLAUD-1126) while every build passed, so any
 * expression prop in a post or backlog draft now fails CI (CLAUD-1140).
 */

const ROOT = process.cwd();
const CONTENT_DIRS = ["src/content/blog", "src/content/backlog"].map((d) => path.join(ROOT, d));

const lines = (source: string) => findExpressionProps(source).map((f) => f.line);

describe("findExpressionProps", () => {
  it("flags a template-literal prop and reports its line and tag", () => {
    const source = "Intro\n\n<MermaidDiagram chart={`flowchart LR\n  a --> b`} />\n";
    expect(findExpressionProps(source)).toEqual([
      expect.objectContaining({ line: 3, tag: "MermaidDiagram" }),
    ]);
  });

  it("flags numbers, braced strings, arrays, objects and spreads", () => {
    const source = '<X num={5} str={"s"} arr={["a"]} obj={{ k: 1 }} {...rest} plain="ok" />';
    expect(findExpressionProps(source)).toHaveLength(5);
  });

  it("flags a prop on a later line of a multi-line tag", () => {
    const source = '<Chart\n  title="Sales"\n  data={rows}\n/>\n';
    expect(lines(source)).toEqual([3]);
  });

  it("flags lowercase HTML elements too", () => {
    expect(lines('<div style={{ color: "red" }}>x</div>')).toEqual([1]);
  });

  it("keeps scanning past a > inside a quoted value or an arrow function", () => {
    expect(lines('<X title="a > b" n={1} />')).toEqual([1]);
    expect(lines("<X f={() => 1} g={2} />")).toEqual([1, 1]);
  });

  it("accepts string-literal props and plain prose", () => {
    const source = [
      '<Tip title="Read the Default">',
      "Body text with a < b and an apostrophe isn't a tag.",
      "</Tip>",
      '<SignalLanesDiagram caption="It\'s fine" />',
      "See <https://example.com> for details.",
    ].join("\n");
    expect(findExpressionProps(source)).toEqual([]);
  });

  it("ignores fenced code, inline code, JSX comments and frontmatter", () => {
    const source = [
      "---",
      'title: "Uses {braces}"',
      "meta: { a: 1 }",
      "---",
      "Inline `<X chart={x} />` is fine.",
      "{/* <X hidden={true} /> */}",
      "```mdx",
      "<MermaidDiagram chart={`flowchart LR`} />",
      "```",
      "~~~tsx",
      "<Y n={1} />",
      "~~~",
      '<Z ok="yes" />',
    ].join("\n");
    expect(findExpressionProps(source)).toEqual([]);
  });

  it("does not let an unclosed fence swallow a real prop before it", () => {
    expect(lines("<X n={1} />\n\n```js\nconst a = {b};\n")).toEqual([1]);
  });
});

describe("posts and backlog drafts", () => {
  const files = CONTENT_DIRS.flatMap((dir) =>
    fs.existsSync(dir)
      ? fs.readdirSync(dir).filter((f) => f.endsWith(".mdx")).map((f) => path.join(dir, f))
      : []
  );

  it("finds the content to scan", () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it("contain no JSX expression props (blockJS would strip them silently)", () => {
    const offenders = files.flatMap((file) =>
      findExpressionProps(fs.readFileSync(file, "utf8")).map(
        (f) => `${path.relative(ROOT, file)}:${f.line} <${f.tag}> ${f.snippet}`
      )
    );
    expect(offenders, "use string props (prop=\"text\") or put examples in fenced code").toEqual([]);
  });
});
