/**
 * Hermes Deployment Part 1 diagrams, research half: the one-day timeline,
 * the research pipeline and the clue-to-verdict board. Editorial SVG,
 * themed to site colors, animated with CSS keyframes (see
 * diagrams-hermes-deployment-motion.tsx). Base styles are the finished
 * diagram; motion only runs when the reader allows it.
 */

import { DiagramLightbox } from "./diagram-lightbox";
import {
  EditorialFrame,
  NodePanel,
  FlowLine,
  Chip,
  SectionLabel,
} from "./diagram-editorial";
import {
  MotionStyle,
  Pulse,
  lit,
  travel,
  motionCss,
} from "./diagrams-hermes-deployment-motion";

interface DiagramProps {
  caption?: string;
}

/* ------------------------------------------------------------------ */
/* 1. Pivot timeline                                                   */
/* ------------------------------------------------------------------ */

const TL_EVENTS = [
  { date: "12-04", sub: ["Qwen4-35B-A3B", "released, Apache 2.0"], accent: "muted" },
  { date: "12-06", sub: ["first plan", "2 agents, v0.23.6"], accent: "muted" },
  { date: "12-08", sub: ["Hermes v1.0.0", "ships"], accent: "cyan" },
  { date: "12-12", sub: ["v1.0.3 ships", "notes are stubs"], accent: "muted" },
] as const;

const TL_PIVOTS = [
  {
    title: "Hermes 1.0 re-pin",
    sub: ["v0.23.6 to v1.0.3", "a tag filter hid 1.x"],
    accent: "cyan",
  },
  {
    title: "Three agents",
    sub: ["Dave, Sgt Johnson, Betty", "added Sgt Johnson, never four"],
    accent: "amber",
  },
  {
    title: "Model pick moved twice",
    sub: ["stock Q6 to Heretic v3 Q5", "32 GiB must-stay cap"],
    accent: "violet",
  },
] as const;

const TL_ORDER = [
  { t: "The question", s: "deploy Hermes 1.0?", accent: "muted" },
  { t: "Re-verify", s: "against v1.0.3", accent: "cyan" },
  { t: "Three agents", s: "Sgt Johnson added", accent: "amber" },
  { t: "Deep research", s: "stock Q6 pick", accent: "muted" },
  { t: "Review fixes", s: "gate, SOUL.md, Jira", accent: "muted" },
  { t: "GitHub Pro", s: "decided to buy", accent: "muted" },
  { t: "Headroom", s: "owner clarifies RAM", accent: "violet" },
  { t: "Light research", s: "Heretic v3 Q5", accent: "violet" },
  { t: "Guide", s: "republished", accent: "muted" },
] as const;

const TL_STEP_X = (i: number) => 20 + (i % 5) * 171;
const TL_STEP_Y = (i: number) => (i < 5 ? 398 : 472);

const TL_CX = [102, 282, 462, 642] as const;
const TL_PIVOT_CX = [155, 440, 725] as const;

const TL_ANIMS = [
  ...TL_EVENTS.map((_, i) => lit(`hd1t-e${i}`, 3 + i * 7, 0.25)),
  lit("hd1t-big", 31, 0.25),
  ...TL_CX.map((_, i) => travel(`hd1t-h${i}`, 5 + i * 7, i < 3 ? 180 : 160)),
  travel("hd1t-down", 34, 0, 24),
  travel("hd1t-bus", 38, -647),
  ...TL_PIVOT_CX.flatMap((_, i) => [
    travel(`hd1t-s${i}`, 42, 0, 24),
    lit(`hd1t-p${i}`, 44 + i * 6, 0.25),
  ]),
  ...TL_ORDER.map((_, i) => lit(`hd1t-o${i}`, 60 + i * 3.5, 0.25)),
];
const TL_CSS = motionCss(18, TL_ANIMS);

/**
 * Nine days on one axis: Qwen4 lands, the first plan is written, Hermes
 * 1.0 ships, and then the three pivots of 2026-12-13 with the order they
 * happened in.
 */
export function HermesPivotTimelineDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Nine days on one axis. The plan was written on 12-06, Hermes 1.0 shipped on 12-08, and on 12-13 three things changed: the version pin, the agent count and the model pick."
      }
    >
      <EditorialFrame
        id="hd1-tl"
        w={880}
        h={570}
        eyebrow="One Day, Three Pivots"
        chips={[
          { label: "12-04 to 12-13", accent: "primary" },
          { label: "3 pivots", accent: "amber" },
        ]}
        footerRight="2026 · nothing installed yet"
      >
        <MotionStyle css={TL_CSS} />

        {/* Earlier events */}
        {TL_EVENTS.map((e, i) => (
          <g key={e.date}>
            <g className={`hd1t-e${i}`}>
              <NodePanel
                x={20 + i * 180}
                y={94}
                w={164}
                h={78}
                accent={e.accent}
                emphasis={e.accent === "cyan"}
                title={e.date}
                sub={[...e.sub]}
                titleSize={17}
                subSize={12}
              />
            </g>
            <path
              d={`M${TL_CX[i]},172 L${TL_CX[i]},204`}
              className="stroke-foreground/25"
              strokeWidth="1.5"
              fill="none"
            />
            <circle cx={TL_CX[i]} cy={204} r={5} className="fill-muted-foreground" />
          </g>
        ))}
        <g className="hd1t-big">
          <NodePanel
            x={744}
            y={94}
            w={116}
            h={78}
            accent="amber"
            emphasis
            title="12-13"
            sub={["the day of", "three pivots"]}
            titleSize={17}
            subSize={12}
          />
        </g>
        <path d="M802,172 L802,204" className="stroke-amber-500/60" strokeWidth="1.5" fill="none" />
        <FlowLine id="hd1-tl" d="M102,204 L792,204" accent="muted" width={2} arrow={false} />
        <circle cx={802} cy={204} r={7} className="fill-amber-500" />

        {/* Bus to the three pivots */}
        <path d="M802,211 L802,228 L155,228" fill="none" className="stroke-amber-500/50" strokeWidth="1.5" />
        {TL_PIVOT_CX.map((cx) => (
          <FlowLine key={cx} id="hd1-tl" d={`M${cx},228 L${cx},252`} accent="amber" />
        ))}

        {TL_PIVOTS.map((p, i) => (
          <g key={p.title} className={`hd1t-p${i}`}>
            <NodePanel
              x={20 + i * 285}
              y={252}
              w={270}
              h={92}
              accent={p.accent}
              emphasis
              title={p.title}
              sub={[...p.sub]}
              titleSize={17}
              subSize={12.5}
            />
          </g>
        ))}

        {/* Order of events on 12-13 */}
        <SectionLabel x={20} y={384} label="12-13, in order" accent="amber" />
        {TL_ORDER.map((o, i) => (
          <g key={o.t}>
            <g className={`hd1t-o${i}`}>
              <NodePanel
                x={TL_STEP_X(i)}
                y={TL_STEP_Y(i)}
                w={156}
                h={54}
                accent={o.accent}
                title={`${i + 1}. ${o.t}`}
                sub={[o.s]}
                titleSize={14.5}
                subSize={12}
              />
            </g>
            {i !== 4 && i !== 8 && (
              <FlowLine
                id="hd1-tl"
                d={`M${TL_STEP_X(i) + 156},${TL_STEP_Y(i) + 27} L${TL_STEP_X(i + 1)},${TL_STEP_Y(i) + 27}`}
                accent="muted"
              />
            )}
          </g>
        ))}
        <FlowLine id="hd1-tl" d="M778,452 L778,462 L98,462 L98,472" accent="muted" />

        {/* Pulses */}
        {TL_CX.map((cx, i) => (
          <Pulse key={cx} x={cx} y={204} cls={`hd1t-h${i}`} accent="amber" />
        ))}
        <Pulse x={802} y={204} cls="hd1t-down" accent="amber" />
        <Pulse x={802} y={228} cls="hd1t-bus" accent="amber" />
        {TL_PIVOT_CX.map((cx, i) => (
          <Pulse key={cx} x={cx} y={228} cls={`hd1t-s${i}`} accent="amber" />
        ))}
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Research pipeline                                                */
/* ------------------------------------------------------------------ */

const RES_LIGHT = [
  { t: "Haiku gatherers", s: "one angle each, verbatim quotes and URLs", check: false },
  { t: "Evidence cards", s: "no conclusions drawn", check: false },
  { t: "Coordinator spot-check", s: "fetches the 1 to 3 pages the answer rests on", check: true },
  { t: "Cited answer", s: "every number traces to a quote", check: false },
] as const;

const RES_DEEP = [
  { t: "Sonnet researchers", s: "one slice of the question each", check: false },
  { t: "Fact-checkers", s: "re-read primary sources, one per notes file", check: true },
  { t: "Writer", s: "cited report, filed in a research repo", check: false },
  { t: "Analysis page + reviewer", s: "a separate reviewer checks before publishing", check: true },
] as const;

const RES_ROW_Y = (i: number) => 206 + i * 70;
const RES_CENTER_Y = (i: number) => RES_ROW_Y(i) + 28;
const RES_HOP_START = (i: number) => (i === 0 ? 169 : RES_CENTER_Y(i - 1));

const RES_ANIMS = [
  lit("hd1r-q", 0, 0.5),
  lit("hd1r-hl", 2, 0.3),
  lit("hd1r-hd", 2, 0.3),
  ...[0, 1, 2, 3].flatMap((i) => [
    travel(`hd1r-lh${i}`, 1 + i * 9, 0, i === 0 ? 65 : 70),
    travel(`hd1r-dh${i}`, 1 + i * 9, 0, i === 0 ? 65 : 70),
    lit(`hd1r-l${i}`, 5 + i * 9, 0.25),
    lit(`hd1r-d${i}`, 5 + i * 9, 0.25),
  ]),
  travel("hd1r-lend", 37, 0, 52),
  travel("hd1r-dend", 37, 0, 52),
  travel("hd1r-bus", 43, -500),
  travel("hd1r-adv", 49, 0, 52),
  lit("hd1r-a0", 53, 0.25),
  travel("hd1r-a01", 57, 285),
  lit("hd1r-a1", 61, 0.25),
  travel("hd1r-a12", 66, 285),
  lit("hd1r-a2", 70, 0.25),
];
const RES_CSS = motionCss(20, RES_ANIMS);

/**
 * A question forks into the cheap quick lookup or the expensive
 * decision-grade run, then both pass the advisor check and land in a
 * decision record and the guide. A claim pulse walks each lane and every
 * check stage lights as it passes.
 */
export function HermesResearchPipelineDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Two research lanes with different price tags. Cheap Haiku gatherers collect quotes and never conclude. The expensive lane adds fact-checkers and a reviewer. Both end at the advisor, a decision record and the guide."
      }
    >
      <EditorialFrame
        id="hd1-res"
        w={880}
        h={626}
        eyebrow="How I Research With the Harness"
        chips={[
          { label: "2 lanes", accent: "primary" },
          { label: "advisor check", accent: "amber" },
        ]}
        footerRight="Cheap gatherers · expensive judgment"
      >
        <MotionStyle css={RES_CSS} />

        <g className="hd1r-q">
          <NodePanel
            x={330}
            y={62}
            w={220}
            h={50}
            accent="primary"
            emphasis
            title="A research question"
            titleSize={17}
          />
        </g>
        <FlowLine id="hd1-res" d="M440,112 L440,128" accent="primary" arrow={false} />
        <path d="M225,128 L655,128" fill="none" className="stroke-primary/50" strokeWidth="1.5" />
        <FlowLine id="hd1-res" d="M225,128 L225,148" accent="cyan" />
        <FlowLine id="hd1-res" d="M655,128 L655,148" accent="violet" />

        {/* Lane headers */}
        <g className="hd1r-hl">
          <NodePanel
            x={20}
            y={148}
            w={410}
            h={42}
            accent="cyan"
            emphasis
            align="left"
            title="/light-research"
            titleSize={17}
          >
            <Chip x={416} y={158} label="up to 4 Haiku" accent="cyan" fontSize={11} anchor="end" />
          </NodePanel>
        </g>
        <g className="hd1r-hd">
          <NodePanel
            x={450}
            y={148}
            w={410}
            h={42}
            accent="violet"
            emphasis
            align="left"
            title="/deep-research"
            titleSize={17}
          >
            <Chip x={846} y={158} label="~1.2M tokens a run" accent="violet" fontSize={11} anchor="end" />
          </NodePanel>
        </g>
        <FlowLine id="hd1-res" d="M225,190 L225,206" accent="cyan" />
        <FlowLine id="hd1-res" d="M655,190 L655,206" accent="violet" />

        {/* Lane stages */}
        {RES_LIGHT.map((s, i) => (
          <g key={s.t}>
            <g className={`hd1r-l${i}`}>
              <NodePanel
                x={20}
                y={RES_ROW_Y(i)}
                w={410}
                h={56}
                accent={s.check ? "amber" : "cyan"}
                emphasis={s.check}
                align="left"
                title={s.t}
                sub={[s.s]}
                titleSize={17}
                subSize={12.5}
              />
            </g>
            {i < 3 && (
              <FlowLine
                id="hd1-res"
                d={`M225,${RES_ROW_Y(i) + 56} L225,${RES_ROW_Y(i + 1)}`}
                accent="cyan"
              />
            )}
          </g>
        ))}
        {RES_DEEP.map((s, i) => (
          <g key={s.t}>
            <g className={`hd1r-d${i}`}>
              <NodePanel
                x={450}
                y={RES_ROW_Y(i)}
                w={410}
                h={56}
                accent={s.check ? "amber" : "violet"}
                emphasis={s.check}
                align="left"
                title={s.t}
                sub={[s.s]}
                titleSize={17}
                subSize={12.5}
              />
            </g>
            {i < 3 && (
              <FlowLine
                id="hd1-res"
                d={`M655,${RES_ROW_Y(i) + 56} L655,${RES_ROW_Y(i + 1)}`}
                accent="violet"
              />
            )}
          </g>
        ))}

        {/* Merge into the advisor */}
        <FlowLine id="hd1-res" d="M225,472 L225,496" accent="muted" arrow={false} />
        <FlowLine id="hd1-res" d="M655,472 L655,496" accent="muted" arrow={false} />
        <path d="M655,496 L155,496" fill="none" className="stroke-foreground/25" strokeWidth="1.5" />
        <FlowLine id="hd1-res" d="M155,496 L155,516" accent="amber" />

        <g className="hd1r-a0">
          <NodePanel
            x={20}
            y={516}
            w={270}
            h={64}
            accent="amber"
            emphasis
            title="Advisor check"
            sub={["stronger reviewer model", "sees the whole transcript"]}
            titleSize={17}
            subSize={12}
          />
        </g>
        <FlowLine id="hd1-res" d="M290,548 L305,548" accent="muted" />
        <g className="hd1r-a1">
          <NodePanel
            x={305}
            y={516}
            w={270}
            h={64}
            accent="emerald"
            title="Decision record"
            sub={["docs/decisions/, Jira,", "vector memory"]}
            titleSize={17}
            subSize={12}
          />
        </g>
        <FlowLine id="hd1-res" d="M575,548 L590,548" accent="muted" />
        <g className="hd1r-a2">
          <NodePanel
            x={590}
            y={516}
            w={270}
            h={64}
            accent="emerald"
            title="Rollout guide"
            sub={["private artifact,", "republished each change"]}
            titleSize={17}
            subSize={12}
          />
        </g>

        {/* Claim pulses */}
        {[0, 1, 2, 3].map((i) => (
          <Pulse key={`l${i}`} x={225} y={RES_HOP_START(i)} cls={`hd1r-lh${i}`} accent="cyan" />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <Pulse key={`d${i}`} x={655} y={RES_HOP_START(i)} cls={`hd1r-dh${i}`} accent="violet" />
        ))}
        <Pulse x={225} y={RES_CENTER_Y(3)} cls="hd1r-lend" accent="cyan" />
        <Pulse x={655} y={RES_CENTER_Y(3)} cls="hd1r-dend" accent="violet" />
        <Pulse x={655} y={496} cls="hd1r-bus" accent="amber" />
        <Pulse x={155} y={496} cls="hd1r-adv" accent="amber" />
        <Pulse x={155} y={548} cls="hd1r-a01" accent="amber" />
        <Pulse x={440} y={548} cls="hd1r-a12" accent="emerald" />
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Clue to verdict board                                            */
/* ------------------------------------------------------------------ */

type Verdict = "Confirmed" | "Consistent" | "Clarified" | "Not used";

const CLUES: {
  claim: string;
  who: string;
  check: string;
  checkSub: string;
  verdict: Verdict;
  vSub: string;
}[] = [
  {
    claim: "One tool off: 2/15 to 15/15",
    who: "Kai",
    check: "GitHub issue 166965",
    checkSub: "execute_code: 2/15 vs 14-15/15",
    verdict: "Confirmed",
    vSub: "one reporter, pre-1.0",
  },
  {
    claim: "Stopped at exactly 250 calls",
    who: "Kai",
    check: "Hermes 1.0 source",
    checkSub: "that cap was removed in 1.0",
    verdict: "Clarified",
    vSub: "old cap, gone in 1.0",
  },
  {
    claim: "64K floor, split by slots",
    who: "Kai",
    check: "Hermes provider docs",
    checkSub: "the docs confirm the floor",
    verdict: "Confirmed",
    vSub: "-np 1 -c 131072",
  },
  {
    claim: "Builds are optimized for MLX",
    who: "Cloudroom",
    check: "HF API search, 12-13",
    checkSub: "only repo found: GGUF files",
    verdict: "Clarified",
    vSub: "found repo holds GGUF",
  },
  {
    claim: "More optimized: 12, 15 and 19",
    who: "Cloudroom",
    check: "Model card, file sizes",
    checkSub: "core GiB, no lookup table",
    verdict: "Clarified",
    vSub: "core size, not RAM",
  },
  {
    claim: "20B table can sit on the SSD",
    who: "Cloudroom",
    check: "theaivibe vmmap run",
    checkSub: "321 MB of 10.7 GB resident",
    verdict: "Consistent",
    vSub: "one machine only",
  },
  {
    claim: "RAM-by-bit-width table",
    who: "Cloudroom",
    check: "The plan measures its own",
    checkSub: "step 1.7 and the bake-off",
    verdict: "Not used",
    vSub: "own budget instead",
  },
];

const VERDICT_ACCENT = {
  Confirmed: "emerald",
  Consistent: "emerald",
  Clarified: "amber",
  "Not used": "muted",
} as const;

const CLUE_Y = (i: number) => 100 + i * 60;

const CLUE_ANIMS = CLUES.flatMap((_, i) => {
  const at = 3 + i * 11;
  return [
    lit(`hd1y-c${i}`, at, 0.2),
    travel(`hd1y-a${i}`, at + 1, 30),
    lit(`hd1y-k${i}`, at + 4, 0.2),
    travel(`hd1y-b${i}`, at + 6, 30),
    lit(`hd1y-v${i}`, at + 9, 0.2),
  ];
});
const CLUE_CSS = motionCss(22, CLUE_ANIMS);

/**
 * Seven video claims, each checked against a primary source
 * and given a verdict. The videos supplied the leads; the file lists,
 * cards, issues and source supplied the specifics.
 */
export function HermesClueVerdictDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Seven claims from the videos, each checked against a primary source, with the verdict beside it. The videos found the leads; the file lists, cards, issues and source supplied the specifics."
      }
    >
      <EditorialFrame
        id="hd1-clue"
        w={880}
        h={560}
        eyebrow="Clues, Then Checks"
        chips={[
          { label: "primary-source checks", accent: "cyan" },
          { label: "leads, not sources", accent: "amber" },
        ]}
        footerRight="Video leads · primary-source verdicts"
      >
        <MotionStyle css={CLUE_CSS} />
        <SectionLabel x={20} y={84} label="Claim in the video" accent="cyan" />
        <SectionLabel x={350} y={84} label="Primary-source check" accent="primary" />
        <SectionLabel x={670} y={84} label="Verdict" accent="amber" />

        {CLUES.map((c, i) => {
          const y = CLUE_Y(i);
          const accent = VERDICT_ACCENT[c.verdict];
          return (
            <g key={c.claim}>
              <g className={`hd1y-c${i}`}>
                <NodePanel
                  x={20}
                  y={y}
                  w={300}
                  h={52}
                  align="left"
                  title={c.claim}
                  sub={[c.who]}
                  titleSize={15}
                  subSize={12}
                />
              </g>
              <FlowLine id="hd1-clue" d={`M320,${y + 26} L350,${y + 26}`} accent="cyan" />
              <g className={`hd1y-k${i}`}>
                <NodePanel
                  x={350}
                  y={y}
                  w={290}
                  h={52}
                  accent="primary"
                  align="left"
                  title={c.check}
                  sub={[c.checkSub]}
                  titleSize={15}
                  subSize={12}
                />
              </g>
              <FlowLine id="hd1-clue" d={`M640,${y + 26} L670,${y + 26}`} accent={accent} />
              <g className={`hd1y-v${i}`}>
                <NodePanel
                  x={670}
                  y={y}
                  w={190}
                  h={52}
                  accent={accent}
                  emphasis={c.verdict !== "Not used"}
                  align="left"
                  title={c.verdict}
                  sub={[c.vSub]}
                  titleSize={15}
                  subSize={12}
                />
              </g>
              <Pulse x={320} y={y + 26} cls={`hd1y-a${i}`} accent="cyan" r={4} />
              <Pulse x={640} y={y + 26} cls={`hd1y-b${i}`} accent="amber" r={4} />
            </g>
          );
        })}
      </EditorialFrame>
    </DiagramLightbox>
  );
}
