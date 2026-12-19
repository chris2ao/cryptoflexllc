/**
 * Tests for GET /feed.xml: the feed carries only the newest posts and is
 * cached at the CDN, so it stays small on Vercel's Fast Origin Transfer meter.
 */

import { describe, it, expect, vi, beforeEach } from "vitest";
import type { BlogPost } from "@/lib/blog";

vi.mock("@/lib/blog");

function makePost(n: number): BlogPost {
  return {
    slug: `post-${n}`,
    title: `Post ${n}`,
    description: `Description ${n}`,
    content: `Body of post ${n}`,
    date: new Date(Date.UTC(2026, 0, 1) + n * 86_400_000).toISOString(),
    author: "Chris Johnson",
    tags: ["test"],
  } as unknown as BlogPost;
}

describe("GET /feed.xml", () => {
  beforeEach(async () => {
    vi.clearAllMocks();
    const { getAllPosts } = await import("@/lib/blog");
    // getAllPosts returns newest first; post-108 is the newest
    const posts = Array.from({ length: 108 }, (_, i) => makePost(108 - i));
    vi.mocked(getAllPosts).mockReturnValue(posts);
  });

  it("includes only the newest FEED_POST_LIMIT posts", async () => {
    const { GET, FEED_POST_LIMIT } = await import("./route");
    const body = await (await GET()).text();
    const items = body.match(/<item>/g) ?? [];
    expect(FEED_POST_LIMIT).toBe(20);
    expect(items).toHaveLength(FEED_POST_LIMIT);
    expect(body).toContain("/blog/post-108<");
    expect(body).toContain("/blog/post-89<");
    expect(body).not.toContain("/blog/post-88<");
  });

  it("caches at the CDN for a day and serves stale for a week", async () => {
    const { GET } = await import("./route");
    const res = await GET();
    expect(res.headers.get("Cache-Control")).toBe(
      "public, s-maxage=86400, stale-while-revalidate=604800"
    );
  });
});
