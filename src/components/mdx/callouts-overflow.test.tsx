import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Tip } from "./callouts";

describe("callout with a code block inside", () => {
  it("lets its text column shrink, so long code scrolls instead of widening the page", () => {
    render(
      <Tip title="Long command">
        <pre data-testid="code">a very long line of code</pre>
      </Tip>,
    );

    // A flex item is never narrower than its content unless min-width is 0.
    const column = screen.getByTestId("code").parentElement?.parentElement;
    expect(column?.parentElement).toHaveClass("flex");
    expect(column).toHaveClass("min-w-0");
  });
});
