# Changelog

All notable changes to this project are documented here.

## 2027-01-02 - Backlog draft: the corrected rules are installed

### What changed
- **Changed** one paragraph of the nightly-read draft: the corrected rulebook and the nightly rules that know the harmless pair of commands are installed now. They have not been through a night yet.

### What was learned
- A draft that says what is not done yet needs a second look right after the work lands.

## 2027-01-02 - Backlog draft corrected: why the nightly read raised its loudest alarm

### What changed
- **Changed** the nightly-read draft and its key diagram: the alarm did not come from signing in to GitHub directly. It came from one command line that named a key and also used the key gate, whose address the nightly rules did not know.
- **Changed** the line about the agent's rulebook: the corrected rules are written, but not installed yet.

### What was learned
- A cause that sounds reasonable is still a guess. Running the rules on each half of the command, and then on both together, showed that neither half raised the alarm by itself.

## 2027-01-02 - Backlog draft: My GPU Was at 100% and Every AI Agent Was Idle

### What changed
- **Added** a backlog draft, part 7 of the Hermes Deployment series, about the nightly read: plain rules first, then a local model, then a digest for the adviser agent.
- **Added** four animated diagrams (alarm grades, the funnel of one night, what leaves the Mac, the key that was not there), a pixel-art cover, three animated clips and two stills.

### What was learned
- The dashboard's office art now loads from an image atlas, so the offline clip renderer needs a small stand-in for the browser's Image.
- Checking the code before writing corrected two claims: the adviser starts from the digest but can open more, and the alarm about a leaving key fired on a command that had no key in it.

## 2026-12-28 - It Looks Like a Game, but It Runs My AI Agents: Build Your Own Hermes HQ

### What changed
- **Added** a backlog draft, Hermes Deployment part 6: the story of the Night Shift Hermes HQ dashboard and a build guide in six steps (see, understand, watch, approve, switch, talk), each with what to lock first.
- **Added** a one-file, read-only starter page for Hermes users, printed whole in the post.
- **Added** 17 dashboard pictures (two animated, two from the running dashboard, the rest with invented data), four animated diagrams and a pixel-art cover.

### What was learned
- A hook has to cover everything the reader can do with the thing. The first two covers were replaced: one told an inside detail of the build, the other showed only the watching.
- The site prints a picture's alt text as its caption, so an extra italic caption doubles it.
- A cover replaced under the same file name keeps showing from the local Next.js image cache until that is cleared.

## 2026-12-27 - Backlog draft cover: Dave on both roads (Home AI Lab #3)

### What changed
- **Changed** the cover back to the two roads that end at one review desk, now with the dashboard's own sprites: Dave in a Muse hoodie on the straight road, Dave in a Qwen bib on the winding one, and Sgt Johnson as the reviewer
- **Changed** the picture description and the cover register to match

### What was learned
- When only the characters should change, start from the old source file and swap them there, so that the layout people liked stays as it is

## 2026-12-27 - Backlog draft edits: Muse vs Qwen4 on Real Work (Home AI Lab #3)

### What changed
- **Changed** the cover to the tortoise and the hare: Muse Glimmer 1.5 hands in a small bundle at the review desk while Qwen4 35B sprints behind with a stack of paper five times as tall, reviewed by the Sgt Johnson sprite from the dashboard
- **Changed** the job loop diagram: it now starts with the owner, who makes the cards and sets the order, and shows Col. Smithers as the adviser Sgt Johnson asks when stuck
- **Changed** the note on edited models: it says who edited them and that results may differ from the models that come directly from the makers

### What was learned
- A familiar story carries a surprising result faster than a new metaphor, as long as the picture stays true to the numbers: the hare is not asleep, it carries more paper

## 2026-12-27 - Backlog draft: Muse vs Qwen4 on Real Work (Home AI Lab #3)

### What changed
- **Added** a backlog draft that follows up on the Qwen4 vs Muse Glimmer test: one day and one night of real pull requests with each local model on the Mac Studio
- **Added** four animated diagrams: tokens and time per pull request, how a job travels from card to merge, work loops that hit the 150-request limit, and the upgrade options that were checked
- **Added** a cover and five cropped screenshots of the Night Shift dashboard

### What was learned
- The slower writer finished sooner: Qwen4 wrote 1.7 times as fast but needed about five times the tokens per pull request
- Fewer mistakes with Muse is likely but not proven: the gap in clean merges could still be luck (p = 0.11)
- Dashboard screenshots need a crop and a text check before they go public, because job titles and account details sit next to the useful numbers

## 2026-12-26 - Backlog Draft: First Real Run of the Skill Loop

### What changed
- **Added** a section to the improve-skill-loop draft with the result of the first real run, on writing-plans: not proven, nothing installed
- **Changed** the warning box, the closing sections, one how-to step and the reading time to match
- **Updated** the wrap-up numbers to 9 real uses, in the text and two diagrams

### What was learned
- A practice score given by the author of a change says little: it rose from 1.13 to 1.75, and the blind test then came out at 0.67 against 0.83

## 2026-12-26 - Backlog Draft: Describe /blog-post as Assisting Tools

### What changed
- **Changed** the improve-skill-loop draft so that `/blog-post` is described as a set of tools that assists with writing the posts, in the text, the cover, its alt text and the scoreboard diagram
- **Changed** the timing results to say that they measure the tools' part of the work only

### What was learned
- Covers and diagrams repeat the wording of the notes, so a change in how something is described has to be made in all of them

## 2026-12-26 - Backlog Draft: The Loop That Improves My Most Used Skills

### What changed
- **Added** the backlog draft "I Built a Loop That Improves My Most Used Claude Code Skills", part 5 of Claude Harness Modernization, with a cover and five animated diagrams
- **Added** a small script and a starting prompt in the post, so readers can try the method on their own skills

### What was learned
- Two statements in the draft go out of date: the first full run on writing-plans has no result yet, and wrap-up is at 8 real uses. Update both before publishing

## 2026-12-24 - Night Shift Agent Sprites Backlog Draft (Hermes Deployment #5)

### What changed
- **Wrote** a backlog draft about the pixel-art offices on the Night Shift dashboard, with three animated clips, four stills, two animated diagrams and a cover (448ffd9)
- **Added** the diagram registrations in `src/components/mdx/index.ts` and both `[slug]/page.tsx` files, plus a cover register row in `docs/cover-graphics-standards.md`

### What was learned
- The site adds quotation marks to block quotes, so typed ones show up doubled. Only a render of the page shows it; validate-mdx and the build pass
- The cover step redrew furniture and a character that already existed as finished art. When a post is about real artwork, compare the cover with the source files before accepting it
- The pipeline made a still image and an animated diagram for the same two ideas. Keep one of each and delete the unused file

## 2026-12-23 - Qwen4 vs Muse Glimmer Backlog Draft (Home AI Lab #2)

### What changed
- **Wrote** a backlog draft comparing Qwen4 35B with Muse Glimmer 1.5 on a Mac Studio, with five animated diagrams, dashboard screenshots and a cover (7b16b97). The post was published later that day (d1d5dad)
- **Added** the diagram registrations in `src/components/mdx/index.ts` and both `[slug]/page.tsx` files, plus a cover register row in `docs/cover-graphics-standards.md`

### What was learned
- Markdown images in posts render as `<figure>` inside `<p>`. This matches the React hydration error #418 seen on the draft page (a match, not a proven cause). Live posts have the same markup and still display. Not fixed yet
- In local `next start` checks with headless Chrome, the phone-width run landed on the login page until cookies were cleared before each load and the auth cookie set again
- The newsletter popup covers diagram captures, so remove fixed-position elements before capturing

## 2026-12-20 - Hermes Part 1 Cover and Opening, Code Block Fix, New Cover Process

### What changed
- **Rewrote** the cover and opening of the Hermes Deployment Part 1 draft to lead with the story instead of version pins (528cd56, CLAUD-1214); the post was published later that day (22f8504)
- **Fixed** the code block language bug by reading the language on the server, which removes a hydration mismatch (PR 64, merged as b7f2575, CLAUD-1213)
- **Added** "What an opener has to do" to `docs/cover-graphics-standards.md`, plus a cold-read step, and put the composition register back into one table (a46d1b1, CLAUD-1217)
- **Updated** the private config repos with the designer, cold-read reviewer, truth check and pipeline changes (`CJClaudin_Mac` ca5b818, `CJClaude_1` 8f0d4e6)
- **Followed up** in a separate session by redrawing five backlog covers under the new rules (8feecc6, CLAUD-1217)

### What was learned
- Asking for a post's "central mechanism" produced evidence boards (hashes, versions, run tables). Covers now start from the story a stranger would care about
- Punchier headlines can be false. The first test cover said every build was green when the post says CI was red for fifteen days, so every cover claim is now checked against the post
- Asking an AI checker to list problems missed two of three errors. Asking for a verdict on every claim, with the sentence that settles it, got all 32 right
- `/sync` compares against local repo copies that it never updates, and cannot tell which side of a changed file is newer, so pull both repos first

## 2026-12-18 - Hermes Deployment Parts 2-4 Backlog Drafts, Part 1 Update

### What changed
- **Wrote** three backlog drafts, Hermes Deployment Parts 2-4 ("The Night Shift"), with 6 diagram files (18 components), covers and screenshots under `public/blog/<slug>/`, 3 cover register rows, and registrations in `src/components/mdx/index.ts` and both `[slug]/page.tsx` files (2b6e0f2)
- **Reviewed** all three drafts with one chief-editor pass across the series before commit
- **Updated** Hermes Deployment Part 1 for what changed after it was written (1c9e336)

### What was learned
- `npm run build` never compiles backlog MDX (the backlog page is force-dynamic and auth-gated), so render-verify through a temporary route plus `next dev`
- Deleting temporary routes leaves stale `.next/dev/types` (validator.ts, routes.d.ts) that fail the next build with TS2307 until `.next/dev` is removed
- Parallel blog-pipeline runs that share a source section listing images each embed every listed image
- Diagram authors can split components into suffixed files (-install, -tests, -gate) that the skill's commit command misses, so stage by name or glob
- One chief-editor agent reading all parts caught cross-part repetition and factual overstatements the per-post editors could not

## 2026-12-13 - Fable Advisor Post, CI Fix, Dependency Sweep, Mermaid Removed

### What changed
- **Published** the blog post "A Second Opinion Before Every Big Move: Fable as My Claude Code Advisor" (d886c27)
- **Moved** the motion diagram helpers out of `diagrams-*.tsx` files; CI had been red since 2026-11-28 because `mobile-diagram-scroll.test.tsx` treats every export of a diagrams-*.tsx file as a diagram (ac92da4, CLAUD-1124)
- **Applied** non-breaking npm audit fixes, 24 to 13 findings (34c59f7, CLAUD-516)
- **Upgraded** nodemailer to 10.6.7, mermaid, shadcn to 4.24.1 and vitest to 4.1.12, removed @types/nodemailer, and pinned postcss-selector-parser to 6.1.6 with an npm override under @tailwindcss/typography; npm audit reports 0 (0142cb9, CLAUD-516)
- **Replaced** the Mermaid diagrams with editorial SVG components (LogLakeCompilerFlowDiagram, PersonaWaveDispatchDiagram, PollRunMismatchDiagram, PlanDocHubDiagram, ThreeIntegrationLayersDiagram) and removed mermaid, the MermaidDiagram component, its registrations and the mermaid branch in code-block.tsx (418ce14, CLAUD-1126)
- **Added** a shared helper module `src/components/mdx/diagram-group.tsx` with GroupBox, Funnel and orthoPath

### What was learned
- The 5 Mermaid diagrams were already broken before any upgrade (measured from 2026-11-26, the oldest retained deployment): next-mdx-remote 6 defaults to `blockJS: true`, which strips JSX expression props such as `chart={...}`, after eccb247 (2026-02-13) removed the `blockJS: false` that 5507ad8 had set. This was first blamed on Mermaid 12 and corrected on 2026-12-14; the scratch-page and Vite tests passed because they skipped MDX. Diagrams are now editorial SVG only
- Verify library upgrades in the real `npm run build` plus `next start`, or on the live site, not in a stand-in bundler
- Turbopack bundles nodemailer into the server chunk; nodemailer 10 was checked in the production bundle with a local SMTP sink (250 OK), and real Gmail auth first runs at the weekly digest cron on 2026-12-14 14:00 UTC
- The CI audit step uses `continue-on-error: true`, so audit findings never fail CI

## 2026-12-13 - Backlog Post on Hermes Deployment Part 1, Pipeline Caption Checks

### What changed
- **Wrote** the backlog draft "Hermes Deployment Part 1: Three Agents, an Uncensored Local Qwen4, and the Research That Changed the Plan" with nine animated diagrams and a new cover (b794c19, CLAUD-1114)
- **Fixed** cover captions and diagram labels after a fact check against source.md
- **Restated** Dave's must-stay memory as a 29 to 31 GiB estimate in the HermesHQ plan, the D19 decision, the research note and the rollout guide (CLAUD-1072)

### What was learned
- Blog-pipeline cover captions and diagram labels can overclaim; check them against source.md before approval (for example "4-bit fell apart" came from a 32-task sample, and a "project manager holds the merge gate" label was wrong because the gate is root-owned)
- In cover HTML, use a non-breaking hyphen (U+2011) to keep "4-bit" together; a white-space:nowrap span broke the layout

## 2026-11-15 - Backlog Post on Third Conflict 2.0 and Cann-Cann 3.0, Blog Pipeline Fixes

### What changed
- **Wrote** the backlog draft "Building the Games I Want to Play: Third Conflict 2.0 and Cann-Cann 3.0" with live-game clips and diagrams (ea3a79e)
- **Fixed** the backlog publish route (`src/app/api/backlog/publish/route.ts`) so `matter.stringify` output passes through the same `rewriteContent` from `scripts/consolidate-tags.mjs`; js-yaml had unquoted `"Python & Data"` and broke the tag-taxonomy CI check on main from 51bd1da (CLAUD-946, bb1a379, CI green)
- **Changed** `validate-mdx.sh` Check 13b to import the repo's `scripts/consolidate-tags.mjs` and run `rewriteContent`, so the local tag check matches CI's "reports no pending changes" test exactly (CLAUD-944); the blog-writer template now emits YAML list-form tags with `&` topics double-quoted
- **Added** an `animated <out-dir> <clip.gif>...` subcommand to `blog-image-convert.py` (gif2webp lossy q82, max 1920 px, source GIF kept); the blog-inline-images agent and `blog-pipeline.js` use it to publish animated GIFs as WebP (CLAUD-945)

### What was learned
- NotebookLM infographics drift on facts and garble text; check them before using them in a post
- Live-game clips come from a Playwright CDP screencast converted to animated WebP
- A local validator that reimplements a CI check drifts; importing the CI script itself keeps them identical

## 2026-11-08 - CLAUD-782: /analytics Refresh Leftovers (One PR, Three Parallel Implementers)

### What changed
- **Closed** the MEDIUM and LOW findings left by the four CLAUD-779 wave reviews (bundle CLAUD-782, split into CLAUD-791, CLAUD-792 and CLAUD-793) in PR #61 (4043527): three implementers in parallel worktrees, controller merges with a typecheck after each, one code review and one security review on the combined diff, every CRITICAL and HIGH fixed before the PR
- **Data and shell:** every KPI tile drives a daily series of its own measure and the Readers sparkline uses the KPI's definition (`src/lib/analytics-queries/overview-engagement.ts`); the post table windows subscribes and comments; digest click-through counts distinct visitors and marks open seven-day windows as partial; the Referrers host list shows each host's dominant class with `mode()`; bare `utm_source` tokens such as `chat-gpt` classify as AI; a parity test pins the bot pattern to the Postgres regex dialect; no range chip lights for a non-preset `days`; Shipping excludes the automated gmail-metrics commits; `analytics.css` is an index of imports over `_styles/*.css`
- **Enrichment:** `ip-validate.ts` on `node:net` with a `BlockList` of reserved IPv4 and IPv6 ranges (mapped, NAT64, 6to4, Teredo, ORCHID), zone ids rejected; a sanitiser strips control, bidi and invisible characters and caps provider strings on write and read; the visitor panel fetches in parallel, tells a 401 apart and returns focus to its opener; Spamhaus DROP read from `drop_v4.json` with a dual-format parser and logged fallbacks
- **Routes, crons and schema:** track beacons get an in-memory limit of 60 per IP per minute (no database query per beacon); `ensureAnalyticsSchema` returns a boolean and the track route falls back to the legacy columns while the DDL chain is failing; new indexes for the reader KPI joins with a fourth presence marker; a retention stage blanks engagement IPs at 90 days and prunes `server_events`, `cron_runs` (90 days), `digest_runs` (365 days) and stale `ip_intel`; cron counts are real (counting CTEs); the Search Console token exchange is shared in flight; digest subjects lose their em dashes

### What was learned
- Postgres `LEAST` and `GREATEST` ignore NULLs, so `LEAST(100, NULL)` is 100: clamp inside a `CASE` that handles the empty denominator first
- The Neon HTTP tag without `fullResults` resolves UPDATE and DELETE to an empty array, so `.count` is always undefined; count through `WITH d AS (... RETURNING 1) SELECT COUNT(*) FROM d`
- A new DDL statement in the lazy schema needs a new presence marker, or a warm database never runs it; the marker count is the contract
- Turbopack resolves `@import "./_styles/x.css"` in a global stylesheet, so a long stylesheet can split by region with the import order as the cascade order and a byte-identical concatenation as the proof

## 2026-11-08 - Vercel Deployment Storage at 100% (Hobby, 10 GB)

### What changed
- **Diagnosed** the Vercel email: 77 deployments from the last 30 days were retained at about 130 MB each (`public/` is 123 MB after the September reduction; the metrics auto-commits stopped on 2026-09-22), and the two-day refresh effort alone pushed about thirty of them. The project was still on the 30-day default retention; the September plan's dashboard step was never applied
- **Deleted** 73 stale deployments (51 production, 6 cancelled, 16 previews of merged branches), keeping the current production, the two before it and the open PR preview; production verified serving afterwards. A deleted deployment stops counting the moment it is deleted, so the quota freed immediately
- **Set** a project retention policy through the Vercel API (preview and production 1 week, cancelled and errored 1 day; Hobby keeps the last 3 production deployments and the newest preview of any open branch regardless) and turned preview deployments off for the project, since QA runs locally and CI on GitHub

### What was learned
- Deployment Storage is build output plus static assets per retained deployment; the recovery window after deletion is free, and the project policy is `PATCH /v9/projects/{id}/deployment-expiration` with string periods (`1d`, `1w`, `1m`), not the day counts the project object reports
- The Vercel MCP `update_project` tool exposes `previewDeploymentsDisabled` but not the retention policy; the policy needs the REST endpoint or the dashboard

## 2026-11-07 - CLAUD-779: /analytics Refresh (4 PRs, One Unattended Session)

### What changed
- **Reviewed** the owner dashboard end to end (`docs/plans/analytics-refresh-review.md`): a forged-referrer crawler was 71% of views, referrers were never captured, the dashboard counted its own visits, two design generations and twelve orphan files sat in one 1,580-line page, and the IP lookup was the February sheet. Verdict: refresh, not redesign. Plan in `docs/plans/analytics-refresh-plan.md`
- **Merged** PRs #55 (wave 1, e82b2d0), #56 (wave 2, b26a80b), #57 (wave 3, 8545030) and #58 (wave 4, 98ae711) the same day, each through tsc, eslint, the full vitest suite, next build, CI, a headless pass on `next start` and one code review plus a security review where the wave touched input or secrets; every CRITICAL and HIGH fixed before merge
- **Added** referrer capture (`document.referrer`, stored as origin plus path) with classes in `src/lib/traffic/referrer.ts`, and `traffic_class` (human, bot, owner, self) on page views with insert-time rules and a bounded batch (`src/lib/traffic/backfill.ts`); the dashboard and backlog paths are untracked; the schema migrates itself through `src/lib/analytics-schema.ts`
- **Rebuilt** the page as one server section per tab under `_sections/` with loaders in `src/lib/analytics-queries/`; seven tabs carried in the URL with only the active one rendered; humans-only numbers by default with a scope toggle; Readers, Read-through and Reader minutes with period deltas replace bounce; a humans and bots trend with publish markers; a post performance table; referrers by class; a compact header and an opaque toolbar that fits every tab at 1440px
- **Ported** nine charts and eleven panels to the editorial system, deleted thirteen orphans and `PanelWrapper`, and guarded the component directory with `editorial-only.test.ts`
- **Replaced** the IP OSINT sheet with a visitor dossier (own history first, enrichment second) reachable from every IP, backed by `src/lib/ip-enrichment` (ipapi.is over HTTPS, RDAP, the Tor exit list and Spamhaus DROP, cached in `ip_intel` and `threat_lists`); the Security tab shows network types and known-bad overlap; the cleanup cron enriches and classifies nightly under a 240 second budget
- **Added** Vercel Web Analytics cross-check and deployments, a GitHub shipping panel, Search Console through a node:crypto service-account JWT, `cron_runs`, `digest_runs` and `server_events` records and an ops panel; owner steps to enable the external sources are CLAUD-781
- **Fixed** on the way: the live feed queried columns that do not exist (empty for months), a hydration mismatch from the live clock, and a stored page path that could act as an open redirect from dashboard links (`src/lib/site-path.ts`)
- **Followed up** the same night with PRs #59 (5d64e40) and #60 (f294f85): the new referrer columns had defaulted to `direct` on every historical row, so the forged crawler read as human once the pending rows cleared; `backfillLegacyReferrers` derives host and class for old rows from the cron and the dashboard's post-response kick, which now also fires while legacy rows remain. Verified live: humans-only views for the last 30 days are 429, not the 2,361 the dashboard claimed before the refresh

### What was learned
- Importing a value from a `"use client"` module into a server component yields a client reference: tsc and the build pass, the route 500s. Only a real `next start` render catches it, so every wave ran the headless harness with a minted analytics cookie before its PR
- `ALTER TABLE ... ADD COLUMN IF NOT EXISTS` still takes the table lock, so a lazy migration on a public beacon route needs a presence check first and a backoff after a failure
- A bounded backfill that takes the oldest pending rows never moves the visible 30-day count while a months-old backlog exists; take newest first
- Same-origin beacons carry the page's own URL as Referer, so a referrer must come from `document.referrer`; the forged `aocr.org` referrer is a documented ByteDance crawler signature

## 2026-11-07 - CLAUD-765: Design and UX Review Implemented (13 Items, 4 PRs)

### What changed
- **Implemented** all 13 items of the Nov 6 2026 design and UX review in one unattended session: four sequential waves, each with 2 or 3 parallel implementers in separate git worktrees and the main session as controller
- **Merged** PRs #50 (226240c), #51 (1cfdfba), #52 (61f2f9d) and #53 (8b6d242) to main the same day. Each passed tsc, eslint, the full vitest suite, next build, CI, a measured visual pass and one code review (wave 3 also a security review), and was verified live on production with headless Chrome
- **Replaced** 206 free-form tags with a 12-topic taxonomy, enforced by `src/__tests__/tag-taxonomy.test.ts` and rewritten by `scripts/consolidate-tags.mjs` (byte-preserving, `--check` mode)
- **Added** `src/lib/subscribe-copy.ts` as the single subscribe copy source; the popup now appears only after a real scroll past 60%
- **Added** `src/lib/identity.ts`, the one identity line used in hero, About, author card, meta and JSON-LD
- **Changed** the Now strip to derive fully from post frontmatter
- **Added** `src/lib/contrast.ts` and a test that measure WCAG ratios from the real `globals.css`
- **Changed** the masthead to one sticky 88px bar with all offsets at 100px/84px
- **Changed** wide tables to use viewport maths instead of `container-type`, because fixed lightboxes live inside the MDX
- **Filed** follow-ups CLAUD-767 (blog pipeline must pick tags from the taxonomy, Ready) and CLAUD-768 (eight minor review findings, Backlog)
- **Closed** both follow-ups the same evening. CLAUD-768 (PR #54, ccd2cf7, split into CLAUD-769 to CLAUD-776): `reaction` is required on POST `/api/comments`; retired tag names resolve to topics in the blog filters (`src/lib/tag-alias.ts`); `usePaging` and `ShowMoreButton` extracted from `BlogList`; the unused `allTags` plumbing removed; the comment form and thread moved to the editorial system; the header CSS test scoped to its rules; a register row for the home SOC cover; the analytics muted labels verified at the AA floor with no change. CLAUD-767: the harness's `validate-mdx.sh` now fails a post whose tags are not 1 to 3 taxonomy topics, and the writer agent carries the topic list

### What was learned
- curl against the production domain receives the Vercel Security Checkpoint page, so live checks need a real browser (a stdlib Node headless-Chrome DevTools harness worked)
- Turbopack cannot build inside a nested worktree with a symlinked node_modules
- The Chrome extension's bridge breaks after a fixed lightbox opens
- Git conflict hunks can drop a shared closing brace when both sides append to the end of a CSS file

---

## 2026-10-28 - Trim Vercel Hobby Usage (Deployment Storage and Fast Origin Transfer)

### What changed
- **Changed** the backlog publish API to move a draft into `src/content/blog` in one Git commit (`moveFile` in `src/lib/github-api.ts`) instead of a create and a delete, so each publish builds and stores one deployment instead of two. A failed move now leaves nothing half published.
- **Added** a Vercel Ignored Build Step (`scripts/vercel-ignore-build.sh`, wired up as `ignoreCommand` in `vercel.json`). Commits that only touch `docs/`, `Plans/`, `content-assets/`, `design_handoff_*/`, `.github/` or root-level `*.md` files no longer build a full deployment. Anything else, or a missing previous commit, still builds.
- **Changed** resource PDFs to load on click (`src/components/pdf-preview.tsx`) instead of in an iframe on page load, and set the audio briefing to `preload="none"`, so visitors and crawlers stop pulling multi-MB Blob files they never open
- **Removed** `src/middleware.ts`. Unmatched paths already 404, the apex redirect is a Vercel domain setting, and Vercel serves HTTPS. The `*.vercel.app` noindex moved to a host-matched header in `next.config.ts`.
- **Added** a 5 minute CDN cache to the public subscriber count (`GET /api/subscribe`). Comments stay uncached because the page refetches right after a post.

### What was learned
- Backlog-only commits still need a deploy, because the `/backlog` preview reads the bundled drafts and their images. The skip list covers only files the site never reads.
- Deployment retention (Project Settings) is the other storage lever and stays a dashboard change

---

## 2026-10-26 - CVE-2026-111497 (Brotli RCE) and Next.js 16.4.3 Upgrade

### What changed
- **Changed** CI (`.github/workflows/ci.yml`) to resolve the latest Node 22.x with `check-latest: true`, so builds pick up the Brotli RCE fix for CVE-2026-111497 (03df285)
- **Upgraded** `next` to 16.4.3 and patched other vulnerable dependencies after a follow-up `npm audit --omit=dev` found critical Next.js 16.3.0 advisories (unauthenticated RCE in Image Optimization and next/og). CI and the Vercel production deploy both succeeded (51450fa)
- **Patched** the same CVE outside this repo: the Mac's Node, both Pi-holes (automatic updates enabled on the backup), and restarted stale services. Openclaw_MissionControl also moved to Next 16.4.3 (8316407)

### What was learned
- A runtime CVE sweep should also run `npm audit --omit=dev`; the Next.js advisories were more severe than the Brotli CVE
- Upgrading a shared library does not fix processes that already loaded it. Restart them and verify with `lsof` (macOS) or `grep "(deleted)" /proc/*/maps` (Linux)
- On Raspbian, unattended-upgrades needs `origin=Raspbian` and `origin=Raspberry Pi Foundation` origins, since the shipped defaults match only origin=Debian
- Hand-installed binaries (dnscrypt-proxy in /opt) get no automatic updates (CLAUD-526)

---

## 2026-10-16 - `published: false` Now Hides a Post (CLAUD-302)

### What changed
- **Fixed** `published: false` in a live post's frontmatter doing nothing. The loader now leaves the post out of every list, feed, sitemap, tag, series and related-posts view, and its URL returns 404. Other explicit no values (quoted or capitalized "false", `no`, `off`, `0`) also hide it, so a hurried pull fails closed.
- **Added** `src/content/hidden-posts.json` and a CI guard (`src/__tests__/published-frontmatter.test.ts`): a hidden post must be listed there, `published` must be a real boolean, near-miss keys like `Published` fail, and backlog drafts may not carry the flag. This catches a pipeline that writes `published: false` straight into `src/content/blog`.
- **Fixed** the publish API carrying a draft's `published` flag into the live post; it now drops the field when it stamps the publish date, and its slug-collision check still sees hidden posts. Added route tests for both.
- **Removed** the leftover `published: false` line from five live posts (the Grand Seiko post and four Home Network Mission Control posts), so they stay visible
- **Changed** the home page hero line to "I'm a security engineer and build with AI agents on my own time."

### What was learned
- To pull a post quickly, set `published: false` and add its slug to `src/content/hidden-posts.json`. The MDX file, its git history and its `public/blog/<slug>/` images stay readable because the repo is public, so delete or redact the content when it must not be seen.

---

## 2026-10-16 - Home Page Refresh (CLAUD-300)

### What changed
- **Replaced** the hardcoded stats ticker (7 of 8 values hand-typed; "117 commits / 7 days" was 14) with a static Now strip: a hand-maintained "Now building" line with an as-of date, the series in progress, and the Monday newsletter
- **Added** a Reading Paths section: the six most recently updated series with 3+ posts, linking to `/blog/series/*`
- **Refreshed** Selected Work: a full-width Home SOC feature (Wazuh, custom SIEM, Mission Control, with derived series links), the site security reviews, Ledgerly, Cramdex, UniFi MCP and the Claude Code setup; the games now live only in the Arcade
- **Merged** About and the CV timeline into one section with a pull quote from a published post, a five-step career path, and a one-line consulting note linking `/services`; removed the standalone Consulting and CV sections
- **Fixed** the Lead Story chip overlapping cover labels, the duplicate "§ 03" label, the drop cap splitting "I'm", the featured work card's dead space and cropped image, Subscribe sitting off the page grid, clipped focus rings on work cards, and the "No tracking" claim (now "No tracking pixels")
- **Fixed** stale game promo stats, verified against the game repos: Cann-Cann 12 weapons, 7 biomes, online multiplayer; Third Conflict 14 random events, 5 difficulty levels
- **Fixed** card scroll reveals: card transitions replaced the `.reveal` fade, and the inline stagger delay also slowed hover; reveals now use `translate` plus a `--stagger` custom property
- **Changed** the hero meta row to the real post count and latest post date, and section numbers to come from page order so they cannot skip
- **Removed** unused `hero.tsx`, `animated-counter.tsx`, `ticker-strip.tsx`, `consulting-section.tsx` and `cv-timeline.tsx`
- **Added** tests for every home component plus a page-level test (sequential labels, no em dashes, links and images that exist); 1144 to 1160 tests

### What was learned
- A card's own `transition` silently replaces the `.reveal` transition at equal specificity, so the fade disappears with no error
- Hand-typed stats go stale fast; the home page now derives everything except `NOW_BUILDING` and the Selected Work list from frontmatter

---

## 2026-10-15 - Quick Tips #3 Backlog Draft and Blog Pipeline Fixes

### What changed
- **Added** backlog draft `jira-for-home-projects.mdx` (Quick Tips, seriesOrder 3) with a cover infographic, three annotated Jira setup screenshots, and two diagrams (`JiraBoardLifecycleDiagram`, `JiraWrapUpSweepDiagram`) registered in `src/components/mdx/index.ts` and both the blog and backlog page component maps (commit ec23a2a)
- **Fixed** broken frontmatter left by the pipeline (a stray multi-line alt text folded into `schemaType`) and two factual errors before commit
- **Fixed** CLAUD-264 in the local `~/.claude` config: the cover script left broken frontmatter while reporting ok (db1b330)
- **Fixed** CLAUD-270 in the local `~/.claude` config: model-written alt text no longer passes through a double-quoted shell argument (edcdde2)

### What was learned
- Model-written text should reach scripts on stdin through a quoted heredoc with a workflow-computed FNV-1a checksum, never as a shell argument
- `blog-set-cover.py` verifies frontmatter with the site's gray-matter (non-YAML engines blocked) before an atomic write, and pins the post to `src/content/{blog,backlog}/<slug>.mdx`
- Backlog posts compile per request, so `npm run build` and validate-mdx miss frontmatter YAML errors

---

## 2026-10-10 - Security Engineering #12 Backlog Draft

### What changed
- **Added** backlog draft (Security Engineering #12) with editorial diagrams

---

## 2026-10-03 - Mobile and Tablet Usability Pass

### What changed
- **Fixed** the masthead CSS overriding Tailwind's hidden classes, which made every page 605px wide on iPhones and pushed the Menu button off-screen (commit 6e9387e, 49 files, +1620/-159)
- **Fixed** about 30 other mobile issues in parallel, including tap sizes gated with `[@media(pointer:coarse)]` so desktop stays pixel-identical
- **Added** a shared `MobileDiagramScroll` wrapper and `diagrams-mobile.css` for diagrams, with a coverage test
- **Fixed** a pre-existing header overflow at 901-1039px desktop widths and a NewsletterPopup bug where the cancel listener never attached, so desktop Escape never saved the dismissal
- **Verified** with Playwright at 320/390/393/820/1024/1280px on production; scrollWidth equals viewport on every page. CI passed (type check, lint, 1040 tests, build)
- **Documented** the approach in `docs/plans/mobile-ux-plan.md`

### What was learned
- Unlayered `globals.css` rules beat Tailwind v4 utilities, so responsive display rules belong in CSS after the base rule
- Local `next start` QA needs an `x-forwarded-proto` header plus CSP stripping

---

## 2026-10-03 - Backlog Draft Corrections and Config Sync

### What changed
- **Noted** VPN remote access in two CryptoFlix backlog drafts (commit 21ed403)
- **Synced** shared Claude Code configuration across companion repositories and retired six old agent definitions
- **Disabled** CI on a decommissioned side repository after a failure email traced back to it

### What was learned
- After a sync agent reports files staged and ready to push, run `git status` yourself to confirm the actual repo state
- An unpinned build backend can break a dormant repository's CI on an unrelated push when a newer release tightens validation; pin build requirements
- The auto-mode classifier can block `gh workflow` commands, including read-only listing, so the owner may need to run them directly

---

## 2026-10-03 - CryptoFlix Backlog Drafts and Home Network Post Redactions

### What changed
- **Added** four CryptoFlix backlog drafts with diagrams, covers, demo screenshots, and a few slides (commit 57e0c64)
- **Redacted** port-forward rule names and the WAN IP in three Home Network Mission Control posts (commit 2676c4d)
- **Added** a cloud storage section to the CryptoFlix flagship draft (commit 19440ae)

### What was learned
- `/backlog` pages compile MDX per request, so `validate-mdx` and `npm run build` can pass while a page returns a 500 at render time (a bare `<meta>` in prose caused this); a local render check with a throwaway `ANALYTICS_SECRET` and Playwright catches it
- NotebookLM decks and infographics can include inaccurate facts and often ignore a dark theme, so each slide needs individual QA before use

---

## 2026-09-27 - Favicon Refresh and the Captain-to-Workflow Rebuild

### What changed
- **Replaced** the default Next.js favicon with the CryptoFlex shield icon (commit 5caaff5) and added a Quick Tips Part 2 backlog draft documenting the swap (commit 4cfd589)
- **Repointed** `docs/cover-graphics-standards.md` at the Assets stage of the new `blog-pipeline` workflow, replacing the retired blog-captain reference
- **Rebuilt** `/blog-post` and four other orchestrators (game, ui-ux, refine, sync/evolve, wrap-up) as saved Workflows (`~/.claude/workflows/blog-pipeline.js`, `team-pipeline.js`) backed by registered (`name:` frontmatter) agents, retiring the blog-captain/director-style agents they replaced
- **Fixed** `validate-mdx.sh`, whose `while read` loop silently skipped a file's unterminated last line; all 90 published posts still pass after the fix

### What was learned
- With `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1`, spawning a named Agent from the main conversation makes it an in-process teammate, and that teammate's own subagents then fail `SubagentHandback`; this was the root cause of a slow `/blog-post` run and cost roughly 12 of the 46 captain minutes. Fix: never pass `name` on orchestrator spawns
- 37 of 38 agent definition files were missing `name:` frontmatter, so their `model` and `tools` settings were silently ignored; registering the name is what makes that frontmatter take effect
- Agent definitions are per-session snapshots: a new file registers mid-session only after a delay, and edits to an existing file need a fresh session to take effect
- Frontmatter PostToolUse hooks still fire under a Workflow agentType, but a hook that exits 0 silently leaves no transcript trace, so an absent effect does not prove the hook never ran
- A tools allowlist drops MCP tools; `disallowedTools: [Agent]` is the workaround when an agent still needs Playwright or context7, and `omitClaudeMd` works for workflow subagents

---

## 2026-08-15 - Bespoke Covers, Composition Standards, and Retiring the Metrics Roll-Call

### What changed
- **Replaced** the Ledgerly Part 2 and Part 3 backlog covers, both clones of the same 2x2 stat-tile template, with bespoke compositions: Part 2 a terminal-style chat transcript with a five-hop rail and a flags block, Part 3 a design-system record card fanning over a teal bus into eight agent lane cards with a 46-square Playwright test rail
- **Rebalanced** the `ChatTurnArchitecture` and `McpHandshakeOrder` inline diagrams (centered request/return lanes, WAL side-car placement, call/response rows with column headers); added an optional `subSize` prop to `NodePanel` (default 11 keeps legacy spacing)
- **Added** `docs/cover-graphics-standards.md` (branding constants, a cover uniqueness rule, a composition register, an art-director QA checklist, verification loop) and extended `docs/editorial-diagram-standards.md` with rendered-scale sizing, balance/fill rules, and type targets
- **Removed** metrics roll-call framing (stacked inventory numbers: post counts, tests passing, files changed, commits shipped) from backlog covers and drafts: the Security Review Round Two stat line, the SIEM upgrade cover (redesigned as a health board), Ledgerly Part 3's closing, and the blog-post v2 lead; encoded the pattern as de-slop tell #11 in the blog voice profile, writer, captain, and brand-graphics agents; published posts and covers were left untouched, per the user
- **Corrected** the Security Review: Round Two draft's unsupported claim that round one was audited "by hand"; reframed the contrast on what is verifiably new in round two (whole-site scope, six lenses including the advocate, the consensus rule) without asserting round one's mechanics

### What was learned
- A repeated cover layout with swapped words reads as a template, not a piece about the post; concept-first composition (state the dominant visual depicting the post's central mechanism) plus an art-director QA pass after every render catches this before it ships
- Diagrams render at roughly 0.83x of their viewBox (920 units into a 768px container), so 11px mono type becomes 9px on screen; a geometrically centered column with every side element on one side reads as lopsided even when technically centered
- Test counts, post counts, files changed, and version numbers are inventory, not story; a model reaches for them because they sound like achievement, but they belong in a sentence only when the argument turns on the number
- Comparison framing between two pieces of work should stick to what is verifiable about the newer one; asserting unstated mechanics of the older one ("audited by hand") is a claim the source material does not support
- A stale `.next/dev/types/validator.ts`, left behind by a fork-run `next dev` gallery route, breaks `tsc` until removed
- A Google Fonts 404 (`fonts.gstatic.com` JetBrains Mono woff2) caused a transient CI build failure that passed on rerun; not a code issue

---

## 2026-08-13 - Backlog/Blog Parity and the Editorial Diagram System

### What changed
- **Matched** backlog draft pages to the production blog: draft cards now show cover infographics and draft detail pages render the same hero/cover layout as published posts
- **Redesigned** all 10 SVG diagrams across the three backlog drafts onto a new editorial diagram system, replacing plain outlined boxes and diagonal connector lines with the cover-infographic aesthetic
- **Added** shared diagram primitives in `src/components/mdx/diagram-editorial.tsx` (EditorialFrame, NodePanel, FlowLine/elbowPath orthogonal connectors, Chip, SectionLabel, StepBadge, TerminalDots, DIAGRAM_ACCENTS) plus a quality contract, `docs/editorial-diagram-standards.md`, with a mandatory screenshot verification loop
- **Updated** `blog-captain.md` and the `/blog-post` skill to require the editorial diagram standard and reject plain-box/diagonal-line diagrams
- **Fixed** `--color-surface-1` through `--color-surface-4` missing from the `globals.css` `@theme` block, which had silently no-opped `bg-surface-2` on blog cards; registered the tokens so `fill-surface-*`/`bg-surface-*` utilities generate
- **Fixed** a third drifting copy of the `tagVarMap` interpolated-class antipattern, found in `FeaturedPosts.tsx` by code review
- **Added** a production-only module cache to the `getAllPosts()` loader
- **Set** `agentRules: false` in `next.config.ts` so `next dev` stops generating `AGENTS.md`/`CLAUDE.md` at the repo root
- **Merged and deployed** PR #45 (`dpl_G58PBFKxPGiiTwG2UeqWXDGgPQXf`, READY) after `tsc`, lint, 812 vitest tests, and a production build all passed

### What was learned
- Theme tokens must be registered in the `@theme` block before their Tailwind utilities generate at all; `bg-surface-2` compiled to nothing for months with no build error, only a visually flat card
- Accent TEXT fills in SVG diagrams must route through theme-flipping tokens (`fill-success`, `fill-warning`, `fill-destructive`, `fill-primary`; cyan has no semantic slot so it uses the literal `fill-cyan-600`) or they wash out in light theme
- Local preview of auth-gated backlog pages is broken out of the box: `.env.local` ships an empty `ANALYTICS_SECRET`, so the HMAC session cookie those pages require can't be minted locally. This session's workaround was a throwaway `ANALYTICS_SECRET=devtest-preview`, a restarted dev server, and a small localhost reverse proxy that injects the session cookie so headless Chrome can screenshot authenticated pages
- The `tagVarMap` interpolated-class antipattern (see 2026-07-21 entry) has now recurred a third time in a different file; a proactive repo-wide grep before release would catch the next copy faster than waiting on code review

---

## 2026-08-13 - Security Review Round Two: Critical RCE Fix and Hardening Batch

### What changed
- **Fixed** a Critical RCE: gray-matter runs `eval()` on a language-tagged frontmatter fence (e.g. `---js`), so a content-only pull request could execute code; added `src/lib/frontmatter.ts` (`parseFrontmatter` guard rejecting language fences and disabling non-YAML engines), a CI fence-check script, and CODEOWNERS on `src/content/**`
- **Fixed** 2 High findings: spoofable client IP derivation (switched from the left-most `X-Forwarded-For` to Vercel-trusted `x-vercel-forwarded-for`/`x-real-ip` with a length cap) and stale dependencies (Next.js/eslint-config-next to 16.3.0, mermaid to 11.16.1; npm audit high count 11 to 7)
- **Fixed** a batch of Medium/Low/a11y findings: namespaced rate-limit keys (previously colliding across 11 endpoints), restored the CSP `frame-src` allowance for `youtube-nocookie.com` (video embeds were silently broken), added `object-src 'none'`, `upgrade-insecure-requests`, and COOP, boot-time env validation (warn-only), OG image route caching/length caps, JSON-LD escaping, contact-log email masking, 403-not-500 on malformed unsubscribe tokens, a 90-day page-view IP anonymization cron, CI least-privilege permissions plus a gitleaks secret scan, and accessible labels on comment/reply forms
- **Verified** every fix with 812 tests, `tsc`, and a full production build, then deployed (PR #43)
- **Published** a backlog post, "Round Two: The Security Review Where a Blog Draft Could Run Code" (Security Engineering #9), documenting the review at a lessons-learned level with 6 new diagram components and a cover infographic (PR #44)
- **Gitignored** `docs/security/` so the local, sensitive review report and its HTML companion stay out of the public repo

### What was learned
- `src/content` is a code directory, not a data directory: gray-matter's `eval()` on a `js`-tagged frontmatter fence means a content-only PR can carry executable code through the build/render pipeline
- A 5-lens security review (AppSec pentester captain, red teamer, researcher, threat-intel, security engineer) plus a customer-advocate agent representing the site owner, with every finding adversarially re-verified before acceptance, caught a Critical that the injection/XSS-focused lenses had all independently rated safe; the catch came from the red team's attack-chain lens
- On Vercel, client IP must come from the platform-trusted `x-vercel-forwarded-for` header, not the spoofable left-most `X-Forwarded-For`; rate limiters need per-endpoint key namespacing or they silently share one counter; a CSP `frame-src` missing `youtube-nocookie.com` breaks embeds with an HTTP 200 and only a console error, invisible without validating the policy against real site behavior
- A harness hook that blocks subagents from writing report files forced findings back through the message channel instead, which cost several round-trips before the review pipeline adapted

---

## 2026-08-02 - AI1 Blog Launch, Vercel CPU Fixes, and a 5.5-Month Comments Outage

### What changed
- **Published** the AI1 AI Security certification post, rethemed around continuous learning, with 4 custom diagrams and a new cover image
- **Fixed** post date rendering (Invalid Date and an off-by-one day bug); added `src/lib/post-date.ts` with tests
- **Fixed** dns-bypass diagram text being illegible in the light theme by registering `--color-warning` in `globals.css`
- **Fixed** GitHub API failures failing silently; added `GitHubApiError` and `describeFailure` with tests
- **Reduced** Fluid Active CPU usage: auto-paused the analytics live feed after 30 min idle, made `/blog` static, and narrowed middleware matcher scope (incl. `next/image` for MDX)
- **Fixed** `/api/comments` returning a 500 on every post since February (missing `parent_id` column) by running the migration in Neon and surfacing load failures in the UI instead of rendering an empty thread

### What was learned
- Middleware runs on the Fluid runtime and bills to Fluid Active CPU, not the Edge Middleware meter (which reads 0/1M) — middleware matcher scope is a direct CPU lever
- Vercel runtime-log queries are bounded by log retention, not traffic; identical counts across a 24h and 7d window is the tell (produced a 30x traffic underestimate here). Several Hobby Observability panels (Middleware→Request Path, Edge Requests→Paths) serve labeled placeholder "Demo Data" listing nonexistent routes, so reading them at face value gives a confidently wrong diagnosis
- Theme-aware SVG diagram text needs semantic tokens (`fill-destructive`, `fill-success`, `fill-warning`) instead of literal Tailwind shades; this site's `dark:` Tailwind variants don't apply because `globals.css` declares `@custom-variant dark (&:is(.dark *))` while dark is the `:root` default and `.light` is the override
- Silent failures are dangerous by design: a failed fetch that renders identically to an empty state can hide a bug for months. `/api/comments` was broken for 5.5 months because the client couldn't tell "no comments" from "comments failed to load"

---

## 2026-04-03 - Claude Code Features Blog Post with Custom SVG Diagrams

### What changed
- **Created** comprehensive blog post on 12 Claude Code features every engineer should know with 14 features, detailed explanations, and visual diagrams
- **Implemented** three custom SVG React diagram components (ConfigStackDiagram, PermissionLevelsDiagram, SerialVsParallelDiagram) following CryptoFlex brand colors and patterns
- **Generated** NotebookLM infographic and 18-slide presentation deck from blog post content
- **Added** diagrams-claude-code-features.tsx component with lightbox-enabled interactive visuals
- **Updated** both backlog/[slug]/page.tsx and blog/[slug]/page.tsx component maps to register new diagram components
- **Produced** LinkedIn draft post summarizing key engineering insights

### What was learned
- MDX component registration must occur in both backlog and blog post page components to ensure rendering works across both content types
- Custom SVG diagram components can be theme-aware using Tailwind color classes while maintaining visual consistency
- NotebookLM content generation produces production-ready assets (infographic, slide deck, PDF) from a single blog post, enabling rapid content repurposing
- End-to-end content pipeline spans blog creation, visual design, asset generation, and social media promotion, with each phase generating distinct deliverables

---
