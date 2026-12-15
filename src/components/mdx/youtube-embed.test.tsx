import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { YouTubeEmbed } from "./youtube-embed";

// MDX can only pass string props: next-mdx-remote's default blockJS strips
// `start={90}` (CLAUD-1140), so posts write `start="90"` and the component
// must turn that into a whole number of seconds itself.
function startParam(start?: number | string): string | null {
  render(<YouTubeEmbed id="abc123" title="Demo video" start={start} />);
  fireEvent.click(screen.getByRole("button"));
  const src = screen.getByTitle("Demo video").getAttribute("src") ?? "";
  return new URL(src).searchParams.get("start");
}

describe("YouTubeEmbed start offset", () => {
  it("accepts the string form MDX can pass", () => {
    expect(startParam("90")).toBe("90");
  });

  it("still accepts a number from TypeScript callers", () => {
    expect(startParam(45)).toBe("45");
  });

  it("drops a missing, zero, negative or non-numeric offset", () => {
    for (const bad of [undefined, "0", "-5", "abc", ""]) {
      expect(startParam(bad)).toBeNull();
      document.body.innerHTML = "";
    }
  });

  it("floors fractional seconds so the URL stays a whole number", () => {
    expect(startParam("12.7")).toBe("12");
  });
});
