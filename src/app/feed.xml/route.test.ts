/**
 * Integration tests for GET /feed.xml
 */

import { describe, it, expect, vi, beforeEach } from "vitest";
import { getAllPosts, type BlogPost } from "@/lib/blog";
import { GET } from "./route";

vi.mock("@/lib/blog");

/** Newest first, like getAllPosts: post-1 is the latest. */
function makePosts(count: number): BlogPost[] {
  return Array.from({ length: count }, (_, i) => ({
    slug: `post-${i + 1}`,
    title: `Post ${i + 1}`,
    date: new Date(Date.UTC(2026, 11, 20 - i)).toISOString().split("T")[0],
    author: "Chris Johnson",
    readingTime: "5 min read",
    description: `Description ${i + 1}`,
    tags: ["RSS & Feeds"],
    content: `Body of post ${i + 1}.`,
  }));
}

async function fetchFeed() {
  const response = await GET();
  const xml = await response.text();
  const doc = new DOMParser().parseFromString(xml, "application/xml");
  const links = Array.from(doc.querySelectorAll("item > link"), (link) => link.textContent);
  return { response, xml, doc, links };
}

describe("GET /feed.xml", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("carries only the 20 newest posts, newest first", async () => {
    vi.mocked(getAllPosts).mockReturnValue(makePosts(25));

    const { links } = await fetchFeed();

    expect(links).toEqual(
      Array.from({ length: 20 }, (_, i) => `https://www.cryptoflexllc.com/blog/post-${i + 1}`)
    );
  });

  it("carries every post when there are fewer than 20", async () => {
    vi.mocked(getAllPosts).mockReturnValue(makePosts(3));

    const { links } = await fetchFeed();

    expect(links).toHaveLength(3);
  });

  it("leaves the shared post list untouched", async () => {
    // getAllPosts returns one cached array in production, which other pages reuse
    const posts = makePosts(25);
    vi.mocked(getAllPosts).mockReturnValue(posts);

    await GET();

    expect(posts).toHaveLength(25);
  });

  it("lets the CDN cache the feed for a day", async () => {
    vi.mocked(getAllPosts).mockReturnValue(makePosts(1));

    const { response } = await fetchFeed();

    expect(response.headers.get("Cache-Control")).toBe("s-maxage=86400, stale-while-revalidate");
    expect(response.headers.get("Content-Type")).toContain("application/rss+xml");
  });

  it("is well-formed XML with the full post body", async () => {
    vi.mocked(getAllPosts).mockReturnValue(makePosts(1));

    const { doc, xml } = await fetchFeed();

    expect(doc.querySelector("parsererror")).toBeNull();
    expect(xml).toContain("<p>Body of post 1.</p>");
    expect(doc.querySelector("item > category")?.textContent).toBe("RSS & Feeds");
  });
});
