import { readFileSync } from "node:fs";
import path from "node:path";
import { cloneElement, type ReactElement, type ReactNode } from "react";
import { hydrateRoot, type Root } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { act } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CodeBlock } from "./code-block";

type Boundary = "resolved" | "lazy";

const isClientModule = /^\s*["']use client["']/.test(
  readFileSync(path.resolve(__dirname, "code-block.tsx"), "utf8")
);

/**
 * React may deliver an element that crosses the server/client boundary as a
 * lazy reference. It renders the same, but it has no `props` to inspect.
 */
function lazyReference(element: ReactNode): ReactNode {
  return {
    $$typeof: Symbol.for("react.lazy"),
    _payload: element,
    _init: (payload: ReactNode) => payload,
  } as unknown as ReactNode;
}

/** The element a client receives for a fenced code block in an MDX post. */
function receivedByClient(code: ReactElement, boundary: Boundary) {
  const props = { children: code };
  // A server component runs before the boundary, a client component after it.
  const sent = (
    isClientModule ? <CodeBlock {...props} /> : CodeBlock(props)
  ) as ReactElement<{ children: ReactNode }>;

  return boundary === "lazy"
    ? cloneElement(sent, { children: lazyReference(sent.props.children) })
    : sent;
}

describe("CodeBlock across the server/client boundary", () => {
  const code = <code className="language-bash">npm install next</code>;
  let root: Root | undefined;

  afterEach(() => {
    act(() => root?.unmount());
    root = undefined;
    document.body.innerHTML = "";
  });

  it.each<Boundary>(["resolved", "lazy"])(
    "puts the language label in the server HTML when the code element is %s",
    (boundary) => {
      const container = document.createElement("div");
      container.innerHTML = renderToString(receivedByClient(code, boundary));

      expect(container.querySelector("span")).toHaveTextContent("bash");
      expect(container.querySelector("pre")).toHaveTextContent(
        "npm install next"
      );
    }
  );

  it("hydrates without a mismatch when only the server got a lazy reference", async () => {
    const onRecoverableError = vi.fn();
    const container = document.createElement("div");
    document.body.append(container);
    container.innerHTML = renderToString(receivedByClient(code, "lazy"));

    await act(async () => {
      root = hydrateRoot(container, receivedByClient(code, "resolved"), {
        onRecoverableError,
      });
    });

    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(container.querySelector("span")).toHaveTextContent("bash");
  });
});
