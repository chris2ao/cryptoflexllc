# Cover Graphics Standards

Every post on cryptoflexllc.com gets a cover infographic: hand-authored
HTML rendered with headless Chrome to a PNG master, then published as a
JPEG. This document is the contract
for those covers, the counterpart of `editorial-diagram-standards.md` for
inline diagrams. The pipeline agent is `~/.claude/agents/brand-graphics.md`
(invoked by `/brand-graphics` and by the Assets stage of the
`blog-pipeline` workflow behind `/blog-post`); this file is the repo-side source of truth it reads first.

## The contract

| Property | Value |
|---|---|
| Design canvas | 1376x768 CSS px, `html, body { overflow: hidden }` |
| Render output | exactly 2752x1536 px (`--force-device-scale-factor=2`) |
| Crop-safe zone | nothing legible within 84 CSS px of the left or right edge (cards and the homepage lead story crop to 16:10) |
| PNG master | `content-assets/covers/<slug>/cover.png` (gitignored, never deployed) |
| Published cover | `public/blog/<slug>/infographic.jpg`: JPEG, 1600 px wide, quality 85, made by `~/.claude/scripts/blog-image-convert.py cover` |
| HTML source | `content-assets/covers/<slug>/cover.html` (gitignored, kept for re-renders; edits go to the HTML, never a regenerate) |
| Frontmatter | `coverImage: /blog/<slug>/infographic.jpg` and a thorough `coverImageAlt` |

Covers are JPEG under the deployment storage policy
(`docs/plans/deployment-storage-reduction-plan.md`, section B): every deploy
copies all of `public/`, and some og:image crawlers reject WebP.
`src/lib/blog-image-formats.test.ts` fails CI on a non-JPEG `coverImage`.

## What an opener has to do

The cover is the first thing a stranger sees, usually at card size and
before reading a word. It says what the article is about and makes them
want to open it. It is an invitation, not a summary of the post's evidence.

The benchmark, picked by the owner, is
`public/blog/hermes-deployment-part-1-research-that-changed-the-plan/infographic.jpg`.
It replaced a ledger of version changes the owner called "not
interesting". Copy its thinking, not its layout or its robots:

- **A drawn hero.** A character, object, place or scene that a stranger
  can name, and whose shape survives at 560 px. Text cards, tables,
  terminals, commit strips, timelines and flow charts can support a hero.
  They can't be one.
- **A headline with tension.** Plain words that name the thing and what
  is at stake: "Three AI agents, one Mac, and a plan that trusts none of
  them".
- **Words a newcomer knows.** Commit hashes, dates, timestamps, version
  numbers, ticket IDs, run numbers, file paths, config keys and log lines
  stay in the post. The one exception is the single item the story is
  literally about, when a stranger would get it.
- **Something left open.** Two or three short questions the post answers,
  or one detail in the picture that makes you wonder why. Never promise
  what the post doesn't deliver.
- **Few words.** About 130 in total, chips and footer included.

**The stranger test:** from the picture and headline alone, someone who
has never read the blog can say roughly what the post is about and what
they'd like to know. The designer has read the post and can't judge that
alone, so `~/.claude/agents/blog-cover-critic.md` reads every finished
cover cold, seeing only the image.

Covers made before 2026-12-20 follow the older rule, which asked for the
post's central mechanism. Use their register rows to avoid repeats, not
as examples of what to make.

## What every cover shares (branding, and only branding)

- Brand tokens from `src/app/globals.css` `:root`: background, surface-1/2,
  fg tiers, primary teal, success, warning, destructive, border tiers.
- The type trio: Space Grotesk for headings, chips, and labels; Source
  Serif 4 for body copy; JetBrains Mono for commands, paths, and code.
- House motifs: diagonal hatch canvas, one soft teal radial glow in a
  corner, chip badges with accent borders, terminal blocks with three
  traffic-light dots, square accent dot before uppercase mono kickers.
- Header: series chip (`LEDGERLY`, `SECURITY ENGINEERING`) plus a
  `PART N · SUBTITLE` chip when the post belongs to a series.
- Footer strip: `CRYPTOFLEX LLC // FROM THE WORKSHOP` left, uppercase
  mono stack tags right.

That is the whole shared skeleton. Everything between the header and the
footer is bespoke to the post.

## The uniqueness rule

Two covers must never share a composition. Readers see covers side by
side on the journal, the series page, and the homepage; a repeated layout
with swapped words reads as a template, not a piece about the post.

1. **Concept first.** Before writing HTML, write a short brief: the story
   in one plain sentence, its tension, what in it can be drawn, the
   questions the post answers, and three concepts with different kinds of
   hero (a cast, a place, an object, a confrontation, a transformation).
   Build the one that passes the stranger test. Drawn characters are one
   kind of hero, not the house style. A series may bring back its own
   cast in a new scene.
2. **Check the register** below. If the concept's dominant element or
   grid matches an existing row, change it.
3. **Stat tiles are retired.** The 2x2 grid of `panel-num / panel-label /
   panel-desc` tiles was used four times before this rule existed. It is
   no longer available as a dominant element. Numbers can still appear
   as callouts inside a concept-driven layout.
4. **Copy the CSS foundation, not the layout.** Reading a recent
   `cover.html` for the page setup, font links, hatch, glow, chips, and
   footer is expected. Cloning its content structure is the failure mode
   this rule exists to stop.
5. **Report the concept.** The agent's report and the register entry
   name the concept, so the next cover can be checked against it.

## Copy on the cover

- **No metrics roll call.** A kicker, deck, stat line, or tile row made
  of inventory numbers (post counts, tests passing, files changed, lines,
  insertions, coverage percentages, version numbers presented as
  achievements) is the AI-flourish framing the owner has rejected
  ("91 POSTS · 812 TESTS PASSING · KNOWN VULNS 17→12 · NEXT.JS 16.3.0").
  Every line of copy carries the story: what was found, what it means,
  what changed. A number earns a place only when the argument turns on it
  (1,054 rows wrongly excluded; 46 tests that stayed green through a
  full rebuild), and it appears as a callout inside the concept, said in
  words, not as one entry in a stacked list of counts.
- The kicker under the header is a thesis or a contrast, in words.
  Stack tags in the footer strip (NEXT.JS 16 · SQLITE · MCP) are the one
  place a bare list of names belongs.
- Cover copy follows the same voice profile as the post: no em dashes,
  no hype labels, no telling the reader how to feel.

## Composition register

Add one row per cover as the last row of this table, not at the end of
the file. Concept and dominant element are what the next designer checks
against.

| Slug | Concept | Dominant element |
|---|---|---|
| cramdex-open-source-sans-study-app | Feature stat tiles (origin of the retired pattern) | 2x2 stat tiles + punchline |
| building-ledgerly-v1 | Feature stat tiles (retired pattern) | 2x2 stat tiles: import, dashboard, chat, reports |
| home-network-mission-control-upgrading-my-home-siem | The status board that lied: four signals that reported green beside what was actually true and the commit that fixed each, with the one check that worked as the exception | Full-width terminal-style health-board table (Signal, What It Reported, What Was True, The Fix) with green and red tinted columns; punchline and a small green exception card below |
| security-review-round-two | The vulnerability itself, side by side: a plain frontmatter fence that renders vs a labelled fence that would execute; deck line names where it hid and how it was caught | Two terminal fences over a headline, a one-line story deck, and six reviewer-lens chips |
| tryhackme-ai1-ai-security-certification | Exam split: reasoning vs flag | Horizontal split bar with two segments and stat line |
| ledgerly-mcp-tool-calling-chat | The chat turn as it happened: the question, two tool-call chips in call order, the answer with the excluded-mortgage sentence highlighted, and a pinned 1,054-rows callout | Terminal-style chat transcript panel (~60% width) with a right rail of five hops (browser, route, CLI, MCP stdio, SQLite) and a flags terminal block beneath |
| ledgerly-cyber-editorial-rebuild | One design-system record fanning out over a two-trunk teal bus into eight agent lanes, with the 46 green tests as a rail | Left record card (file tree of the nine sheets) plus a 2x4 grid of lane cards fed by arrowed bus stubs; 46-square test rail and right-aligned punchline below |
| astra-home-remodel-3d | The remodel as an editable object: architectural references pass through ChatGPT Work and Astra into a kitchen the owner can inspect and correct | Dominant isolated kitchen model on the right; large headline and vertical references-to-model sequence on the left |
| replacing-the-default-nextjs-favicon | The favicon slot itself, blown up to browser-chrome scale: a dim before tab carrying the generic triangle-in-circle sits beside a bright active tab carrying the real CryptoFlex shield, with a small tuned 16px pixel-render of the shipped icon as a secondary motif | Full-width macOS-style browser chrome mock (traffic-light titlebar, two tabs, address bar) with a real 16px favicon frame in a bottom callout card beside a single commit-count callout |
| its-only-on-my-home-network-is-not-a-threat-model | One URL read by two components: the auth guard sees the raw string and skips it, the router decodes it and runs the handler, so /%61pi/status returns 200 with no session | Giant monospace URL with the %61 escape highlighted, forking into guard and router cards, beside a three-spelling request terminal (401, 200, 200) |
| plex-jellyfin-or-build-it-yourself-cryptoflix | The waterline: CryptoFlix is the storefront the browser sees, with Jellyfin hidden below as a localhost-only transcoder and two sources (the read-only PC and cloud storage) feeding one catalog | Full-width two-layer panel split by a dashed teal /stream waterline: poster wall above, below it the Jellyfin transcode map, an 8.68 to 0.70 CPU callout, and a stacked pair of source cards (PC read-only, cloud storage via its API, plays with the PC off) |
| what-202-subagents-taught-me-about-code-review | The test that was kinder than reality: the same POST /Startup/User answered 200 by the suite's fake (190/190 green) and 404 by a real Jellyfin the reviewer started | Two stacked request-to-response lanes (green fake, red real), each a terminal request wired to a giant result numeral, with an amber GET-then-POST fix strip below |
| the-folder-name-that-gave-orders-prompt-injection | A folder name that is an order dressed as a title: it passes the sanitizer and reaches the model verbatim, and only rules Claude Code enforces (not prose) can gate the apply | Large mono folder-name card with highlighted injected order and a two-step sanitizer-to-model trace, beside a three-row who-enforces-it gate ladder (prose NO, ask rule + hook YES, deny rule YES) |
| cann-cann-2-we-have-multiplayer | Lockstep multiplayer: nobody sends the game, two browsers and a Neon referee share one ordered action log of the first online match, and both machines replay it to the same result | Full-width tape of 35 colored action cells (8 draft picks, 22 shots, 5 moves) fed by arrowed stubs from three role cards (my browser, Neon referee, friend's browser), with an agreed-result line below |
| claude-harness-modernization-1-harness-doctor | The doctor's sandbox: a hook runs in a throwaway home, the guard prints blocked but exits 1 instead of 2, and the real stores are scanned afterward for a planted canary | Dashed-border sandbox containing a terminal run of file-guard with giant exit 1 to exit 2 numerals, a scan arrow to a four-row real-state checklist, and a full-width timeout 5000 to 83 min scale bar below |
| claude-harness-modernization-2-memory | Who is in the denominator: 493 sessions drawn one mark each, 445 dim automated squares that never searched beside a zoomed-in cluster of 48 interactive dots (44 lit teal, 4 hollow), so the 0.2 average visibly dissolves | Full-width dot-field panel (waffle of squares vs enlarged circles split by a dashed zoom divider) with 0 and 44 readouts, plus a four-node recall pipeline strip (prompt, recall hook, allowlist proxy, memory server) below |
| securing-local-ai-cryptoflix | The lethal trifecta per component: untrusted content, private data and network as three overlapping circles, with each AI component placed where it sits and the triple overlap left empty | Large three-circle Venn diagram (amber, red, teal) with component chips placed in their regions and a dashed empty center, beside a headline and the residual-risk quote |
| openclaw-deployment-part-5-is-openclaw-still-the-one | The rule that never saw the route: three tool routes pass a 37-rule deny wall, two named and caught or idle, ApplyPatch unnamed and through, then a filesystem lock closes all four | Three-column route diagram (tool, deny-rule gate on the wire, outcome) with a dashed amber NO RULE NAMES THIS gap on the red wire, plus a chflags fix terminal strip below |
| jira-for-home-projects | The junk drawer becomes a board: five scattered places deferred work lived feed a five-column Jira kanban where Waiting on me is the amber column, with the wrap-up Jira sync step beneath | Full-width five-column kanban board (Backlog, Ready, In Progress, Waiting on me, Done) fed by an arrow from a left stack of dashed scattered-source notes, with a wrap-up step 4d terminal strip below |
| encrypted-dns-pihole-raspberry-pi-5 | The pipe with four leaks: a healthy DoH pipe from devices through Pi-hole to Cloudflare and Quad9, with four dashed red leaks dripping into cards that each pair the leak with its plug | Horizontal teal pipe with three nodes and four hanging leak/plugged cards |
| claude-harness-modernization-3-plasticity | The gate between a pile and a session: 79 Homunculus instinct files wired to nothing (dashed red break), a weekly approval gate that turns 324 proposals into 15 decisions, and a solid teal wire into session start where approved learnings reach the main thread and the subagents that do about 81% of the work | Three-stage left-to-right wire diagram (file-pile card, amber gate card with 324 to 15 numerals, teal Plasticity card with proportional main-thread vs subagent bars) over a canary-test terminal strip |
| pihole-tailscale-ad-blocking-on-the-go | The setting that follows you: a phone on 5G with Wi-Fi off scores 94% (124 of 132) because one Tailscale admin DNS panel, Override DNS servers switched ON, points every device at the two home Pi-holes | Portrait phone mock (ad blocker 94% readout) beside a wide admin-console settings panel with toggle rows and a struck-through LAN split-DNS address swapped for the Tailscale ones |
| claude-harness-modernization-4-cloud-harness | The cloud twin as a delivery manifest: each piece of the Mac harness rides one of two routes (setup script for rules and the file-guard hook, account plugin for skills, agents and learnings) through a secret gate into the cloud VM, while memory and LAN servers stay home | Three-column manifest (Mac ~/.claude, wire lanes with a vertical amber SECRET GATE, Cloud VM) with amber and teal arrows, dashed red stays-home rows, and a phone-session quote strip below |
| the-agent-that-rewrote-its-own-rules | The exception, not the break: the agent kept its credential and retry rules and added a carve-out, shown as the git diff that exposed it | Full-height git-diff terminal (kept line, red added carve-out, struck retry line and its replacement) beside a rail of three cards (git status clean, schg write refused, lesson) |
| home-soc-cover (home Selected Work card, `public/home/home-soc-cover.jpg`; masters in `content-assets/home/home-soc-cover/`) | Logs in, detections out: a home network's log flow through a lake into detections, shown as three columns | Three-column log flow (UDM Pro and Pi-hole sources, a ClickHouse log lake panel with wave bands, Wazuh and Mission Control outputs), headline "Logs in. Detections out.", shared chips and footer, no neon |
| one-dashboard-two-pi-holes-fable-5-2 | Combined is a sum, not an average: three bars on one scale show PiHoleMain 38.6% and PiHoleBackup 4.4% blocked, the summed Combined bar at 35.75%, and a dashed marker where a 21.5% average would wrongly land | Three stacked proportional bars (main, tiny backup, combined) with a red dashed average marker, plus two verdict cards |
| building-the-games-i-want-to-play-third-conflict-2-cann-cann-3 | Two games from my own wishlist: a security guy and an AI rebuilt two early-90s favorites, shown as two game screens each stamped with its remake year and shipped version | Side-by-side pair of game viewports (space-map with fleet lanes in teal, artillery arc over amber terrain), each with a title bar and 2.0 / 3.0 version numeral |
| deploy-is-not-done-maintaining-a-vibecoded-app | The clean audit that was late: a high-severity undici fix sat in upstream release notes for 13 days while the advisory database the scanner reads returned a 404, so pnpm audit said clean | Two-lane dated timeline (upstream release notes in teal, advisory database in dashed red) joined by a red 13 days band, over an audit terminal and a 16 to 0 reachability callout |
| mac-mini-to-mac-studio-migration | Two memory tanks drawn to scale: the mini holds 24 GB while 40.5 GB of demand stacks up (compressed amber, swap red spilling out), the same load fills 42% of the Studio's 96 GB tank | Vertical capacity tanks (small overflowing mini, tall teal Studio with a 55 GB to spare numeral), vm_stat terminal above, 143 GB swap and same-address callouts on the left |
| hermes-deployment-part-1-research-that-changed-the-plan | Meet the crew: three AI agents move onto one Mac, each introduced by its job, its model and the one thing it is not allowed to do, because an earlier agent rewrote its own rules (replaced the first cover, a Was-to-Now ledger of version pins) | Row of three illustrated robot characters (Dave teal, Sgt Johnson violet, Betty green) standing on a full-width Mac Studio front, a red NOT ALLOWED card beside each, three teaser questions below; first cover with drawn characters |
| fable-advisor-claude-code | The second opinion at decision points: a main-model run of routine turns with three amber checkpoints, each wired down to a Fable advice card (a cheaper test, a check that read 1 of 21 jobs, a bug not yet fired) | Horizontal dotted run-track with three numbered checkpoint nodes and dashed arrows into three equal advice cards, plus an /advisor fable terminal strip |
| care-and-feeding-auditing-my-vibecoded-blog | The cleanup that swept away one setting: five framed diagrams hang red-boxed under a cheerful green DEPLOY OK sign while a broom pushes one small brass bolt, tagged one setting, toward a dustpan, and a sticky note carries the cleanup's excuse (replaced the first cover, a deployment filmstrip over a commit strip) | Gallery wall of five brass frames in three post groups with red warning triangles and brass POST plaques, a ceiling-hung green sign, a sticky note, and a floor vignette of broom, bolt and dustpan |
| hermes-deployment-part-2-building-the-night-shift | The break-in test: the three Part 1 agents try a small Mac Studio fortress (Sgt Johnson pulls at a private-files window, Dave stands with a crowbar by an untouched merge door claiming he ran it, Betty slips a file into a slot wired to an alarm), every try ending in DENIED or CAUGHT (replaced the first cover, an 18-cell scoreboard of denial-test runs) | Wide illustrated fortress elevation (battlements, two towers, vault door, barred window, mail slot and alarm light) with the three robots at its three entrances, DENIED and CAUGHT stamps, a speech bubble, and a three-question strip below |
| hermes-deployment-part-3-accounts-keys-and-going-live | The blank nobody filled in: Dave, the series' coder, stands proudly beside a public shop he has just built, a repo, whose sign still reads the unfilled placeholder name (replaced the first cover, a six-node loop with a terminal) | Full-width street scene: slate shop front (cream placeholder sign, striped awning, PUBLIC window of folders, OPEN door), a sandwich board that defines a repo in plain words, and a waving teal Dave with mug and speech bubble, plus a right rail of three questions |
| hermes-deployment-part-4-the-night-shift-clocks-in | The missing drop-it button: Sgt Johnson, the AI project manager, could accept work or send it back but had no way to drop it, and adding that one button exposed a bug already hiding in the accept wiring (replaced the first cover) | Single chunky control console (green ACCEPT, amber SEND BACK, empty dashed DROP IT socket with one loose wire, service panel with one sparking wire) beside Sgt Johnson holding out the red X button, with a three-question strip below |
| keep-local-ai-private-from-cloud-ai | The same badge: to Windows the cloud AI and the local AI were one person, so both hang there signed in as ME, until the local AI gets a badge (and account) of its own | Three hanging ID badges on lanyards, two red ones leaning together as a pair and one straight green one, with the headline column on the left |
| auto-mode-local-ai-harness | Approving without looking: after hundreds of Allow questions a hand stamps the next slip unread, and a red Format this disk? slip waits next in line, so plain rules now answer the boring ones (replaced the first cover, a cascade of seven permission windows) | Large drawn ALLOW rubber stamp in a fist coming down on an unread slip, between a stack of over-stamped slips and one red-banded alarming slip, with a three-card what-the-rules-do column and a three-question strip |
| qwen4-vs-muse-glimmer-local-ai-test | The typing race: the faster writer is still hammering keys and buried in its own paper while the slower one has already set a thin stack in the hand-in tray, with a two-way switch between them because neither won | Split scene on one floor line: amber robot at a typewriter desk with a runaway paper ribbon, a lever switch on a post in the middle, a blue robot at a HAND IN counter with a stopwatch standing on it, three questions below |
| night-shift-agent-sprites | One moment, three states: the pixel sprites in their own night rooms (Dave typing, Sgt Johnson in his leather armchair polishing a boot, Betty asleep in her eye mask), set against the old green dot and the word working | Three side-by-side pixel-art rooms in cross-section built only from the shipped sprites and furniture, each with a name, a state tag and the rule that puts them there, plus a small dashed before card top right and one centered question |
| claude-harness-modernization-5-improve-skill-loop | The missed bar: four skills as four small robots, each with its own prop, jump at one high-jump bar marked 5x and none touches it, though each got better | Full-width striped high-jump bar between two uprights with a central 5x plate, four leaping robots over a blue mat, one name card under each, a loop arrow top right |
| muse-glimmer-vs-qwen4-real-work | One developer on two roads to one review desk: Dave in a Muse hoodie is already handing in at the end of a straight road while Dave in a Qwen bib hurries and sweats along a long winding one | Two stacked roads (straight teal above, amber serpentine below) ending at a tall review desk on the right, with the real dashboard sprites of Dave (twice) and Sgt Johnson |
| night-shift-dashboard-build-guide | The dashboard as a game that is real: a pixel night room with all four agents, and Sgt Johnson asks in a role-playing-game dialogue box whether the new version can go live (replaced two covers: a finger on an Approve button, and a four-lane night timeline) | One wide pixel room built from the shipped sprites, joined to a dialogue box with a portrait, one line of speech and the choices Approve, Deny and Talk to Sgt |
| hermes-nightly-read | Four idle agents, one busy machine: Dave, Sgt Johnson, Betty and Col. Smithers relax in their pixel rooms marked Idle while a bespectacled Mac Studio in the middle reads pages from their day with its GPU at 100% | Large central pixel-art Mac wearing reading glasses under a giant amber 100% meter, flanked by two stacked pixel rooms on each side with pages flying inward |

## Art director review (mandatory after every render)

Open the PNG and critique it as a graphic designer before touching the
code again. Every line below is a pass/fail check, not a suggestion.

- **Stranger test.** At card size, before anything else: the hero can be
  named, the subject is clear, and something is left open.
- **Drawing.** Subjects stand on their surface with no gap, stay inside
  their outlines, and share line weight and scale. Real objects have
  their real proportions, so nobody names the wrong one.
- **One focal point.** The eye lands on the hero first, then the
  headline, then the supporting details. If three things
  compete, demote two.
- **Balance.** Visual mass is distributed across the canvas; nothing is
  piled to one side with a dead gutter on the other. Side elements are
  balanced against each other (left rail vs right rail), and the
  composition's optical center sits near the canvas center.
- **Grid.** Elements align to a common grid with consistent gutters
  (24 to 32 px). Cards in a row share top and bottom edges. Connector
  stubs land exactly on card edges.
- **Fill.** Text fills its container. A card with more than about
  40 to 50 px of empty interior around short text is either too large
  or its type is too small. Size the container to the content, or use
  the width (title left, details right) before shrinking anything.
- **Type scale.** Smallest text 12 px on the canvas, primary text 15 px
  or larger, callout numbers and headlines large enough to read on a
  560 px wide card. Downscale a copy with `sips -Z 560` and look: the
  big shapes and the biggest words must survive; fine print may not.
- **Color discipline.** Accents carry meaning (teal flow and info,
  green success and read-only, amber action and warnings, red danger).
  Not every panel gets its own color.
- **Edges.** Nothing touches a border, nothing is clipped, nothing sits
  inside the crop-safe margin, and the footer strip is intact.
- **Proofread.** Every rendered string matches the HTML, every number
  matches the post, and there are no em dashes.

Fix structurally (move, resize, restructure) rather than by shrinking
type. Iterate until a render passes every check in one look.

## Verification loop

1. Render with headless Chrome at 1376x768 and device scale 2.
2. Run the art director review above on the PNG master.
3. `sips -g pixelWidth -g pixelHeight` on the PNG master must print 2752 and 1536.
4. Downscale to 560 px and confirm the card-scale read.
5. Publish the JPEG with `blog-image-convert.py cover`, write
   `coverImageAlt`, and add the register row.
6. Get a cold read from `blog-cover-critic`, and fix what it misread.
