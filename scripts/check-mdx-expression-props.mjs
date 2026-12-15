#!/usr/bin/env node
// Finds JSX expression attributes (`prop={...}` and `{...spread}`) in MDX.
//
// The blog renders posts with next-mdx-remote at its default `blockJS: true`,
// which silently strips every expression attribute: only `prop="text"` reaches
// the component. That kept five Mermaid diagrams broken in production for
// months while every build passed (CLAUD-1126), so this check makes the
// stripping loud (CLAUD-1140). Used by src/__tests__/mdx-expression-props.test.ts
// in CI and by ~/.claude/scripts/validate-mdx.sh at authoring time.
//
// CLI: node scripts/check-mdx-expression-props.mjs <file.mdx>...
// Prints one line per finding and exits 1 when any are found.

import fs from "node:fs";
import { pathToFileURL } from "node:url";

const blank = (text) => text.replace(/[^\n]/g, " ");

/** Replaces frontmatter, fenced code, JSX comments and inline code with spaces, keeping line breaks. */
function maskIgnored(source) {
  let text = source;
  const frontmatter = text.match(/^---\r?\n[\s\S]*?\r?\n---(?=\r?\n|$)/);
  if (frontmatter) text = blank(frontmatter[0]) + text.slice(frontmatter[0].length);

  let fence = null;
  text = text
    .split("\n")
    .map((line) => {
      if (fence) {
        const close = line.match(/^\s{0,3}(`{3,}|~{3,})\s*$/);
        if (close && close[1][0] === fence[0] && close[1].length >= fence.length) fence = null;
        return blank(line);
      }
      const open = line.match(/^\s{0,3}(`{3,}|~{3,})/);
      if (open) {
        fence = open[1];
        return blank(line);
      }
      return line;
    })
    .join("\n");

  return text.replace(/\{\/\*[\s\S]*?\*\/\}/g, blank).replace(/(`+)[^\n]*?\1/g, blank);
}

/** Returns the index just past the brace group that starts at `start`. */
function skipBraces(text, start) {
  let depth = 0;
  let quote = null;
  for (let i = start; i < text.length; i++) {
    const ch = text[i];
    if (quote) {
      if (ch === "\\") i++;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") quote = ch;
    else if (ch === "{") depth++;
    else if (ch === "}" && --depth === 0) return i + 1;
  }
  return text.length;
}

/**
 * @param {string} source MDX file contents
 * @returns {{ line: number, tag: string, snippet: string }[]}
 */
export function findExpressionProps(source) {
  const text = maskIgnored(source);
  const sourceLines = source.split("\n");
  const lineOf = (index) => text.slice(0, index).split("\n").length;
  const findings = [];
  const tagStart = /<([A-Za-z][\w.:-]*)/g;

  let match;
  while ((match = tagStart.exec(text))) {
    let i = match.index + match[0].length;
    let quote = null;
    while (i < text.length) {
      const ch = text[i];
      if (ch === "\n" && /^\r?\n/.test(text.slice(i + 1, i + 3))) break; // blank line: not a tag
      if (quote) {
        if (ch === quote) quote = null;
        i++;
      } else if (ch === '"' || ch === "'") {
        quote = ch;
        i++;
      } else if (ch === "{") {
        const line = lineOf(i);
        findings.push({ line, tag: match[1], snippet: sourceLines[line - 1].trim().slice(0, 100) });
        i = skipBraces(text, i);
      } else if (ch === ">" || ch === "<") {
        break;
      } else {
        i++;
      }
    }
    tagStart.lastIndex = Math.max(tagStart.lastIndex, i);
  }
  return findings;
}

const isCli = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isCli) {
  let found = 0;
  for (const file of process.argv.slice(2)) {
    for (const f of findExpressionProps(fs.readFileSync(file, "utf8"))) {
      found++;
      console.log(`${file}:${f.line} <${f.tag}> ${f.snippet}`);
    }
  }
  if (found > 0) {
    console.error(`${found} JSX expression prop(s): next-mdx-remote blockJS strips these. Use prop="text" or fenced code.`);
    process.exit(1);
  }
}
