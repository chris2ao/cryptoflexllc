/** Mission Control Phase 3 blog post diagrams: editorial SVG, themed to site colors */

import { DiagramLightbox } from "./diagram-lightbox";
import { EditorialFrame, NodePanel, FlowLine } from "./diagram-editorial";
import { GroupBox, orthoPath } from "./diagram-group";

interface DiagramProps {
  caption?: string;
}

const T = 17;
const S = 12.5;

/**
 * The plan doc is the hub: Phase 2 feeds it, the Codex session reads it,
 * the Claude Code session reads it, and the final step writes back to it.
 * The Codex session hands its wrap-up to the Claude Code session.
 */
export function PlanDocHubDiagram({ caption }: DiagramProps) {
  const ID = "hnhub1";
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The plan doc is the node every other arrow touches. Phase 2 feeds it, the Codex session and the Claude Code session both read it, and the final update flows back into it."
      }
    >
      <EditorialFrame
        id={ID}
        w={960}
        h={674}
        eyebrow="The plan doc as the hub"
        chips={[
          { label: "2 sessions", accent: "violet" },
          { label: "1 plan doc", accent: "primary" },
        ]}
        footerRight="Phase 2 · Codex · Claude Code"
      >
        {/* Plan Doc (hub) */}
        <GroupBox x={28} y={100} w={242} h={262} label="Plan Doc" accent="primary" />
        <NodePanel
          x={41}
          y={136}
          w={216}
          h={210}
          accent="primary"
          emphasis
          title="docs/plans/"
          sub={[
            "2026-04-26-cyber-",
            "redesign-followups.md",
            "20 deferred items,",
            "2 phased feature designs,",
            "slice menu A-F",
          ]}
          titleSize={T}
          subSize={S}
        />

        {/* Phase 2 ends */}
        <GroupBox x={28} y={492} w={242} h={138} label="Phase 2 ends" accent="muted" />
        <NodePanel
          x={41}
          y={528}
          w={216}
          h={88}
          title="Persona team produces"
          sub={["18 findings,", "5 same-session fixes"]}
          titleSize={T}
          subSize={S}
        />
        <FlowLine id={ID} d="M170,528 L170,346" accent="primary" width={2} />

        {/* Codex Session */}
        <GroupBox x={314} y={100} w={286} h={346} label="Codex Session" accent="cyan" />
        <NodePanel
          x={326}
          y={136}
          w={262}
          h={64}
          accent="cyan"
          title="Reads doc, picks Slice E"
          titleSize={T}
          subSize={S}
        />
        <NodePanel
          x={326}
          y={228}
          w={262}
          h={88}
          accent="cyan"
          title="Ships Phase 1.1, 1.2, 1.3"
          sub={["37 files +1675 -118", "521 backend, 141 Vitest"]}
          titleSize={T}
          subSize={S}
        />
        <NodePanel
          x={326}
          y={344}
          w={262}
          h={88}
          accent="red"
          title="Hits weekly plan limit"
          sub={["writes session-wrap-up.md", "opens PR 5 (CI red)"]}
          titleSize={T}
          subSize={S}
        />
        <FlowLine id={ID} d="M457,200 L457,228" accent="cyan" />
        <FlowLine id={ID} d="M457,316 L457,344" accent="cyan" />

        {/* Claude Code Session */}
        <GroupBox x={644} y={100} w={288} h={530} label="Claude Code Session" accent="violet" />
        <NodePanel
          x={656}
          y={136}
          w={264}
          h={64}
          accent="violet"
          title="Reads doc + wrap-up + diff"
          titleSize={T}
          subSize={S}
        />
        <NodePanel
          x={656}
          y={228}
          w={264}
          h={88}
          accent="violet"
          title="Fixes ruff format,"
          sub={["closes PII gap on", "domain endpoint"]}
          titleSize={T}
          subSize={S}
        />
        <NodePanel
          x={656}
          y={344}
          w={264}
          h={72}
          accent="emerald"
          title="PR 5 green, merged"
          sub={["522 backend, 141 Vitest, 15 PW"]}
          titleSize={T}
          subSize={S}
        />
        <NodePanel
          x={656}
          y={444}
          w={264}
          h={72}
          accent="violet"
          title="Same session, fresh branch"
          sub={["sweeps 11 deferred items"]}
          titleSize={T}
          subSize={S}
        />
        <NodePanel
          x={656}
          y={544}
          w={264}
          h={72}
          accent="emerald"
          title="PR 6 green, merged"
          sub={["523 backend, 141 Vitest, 15 PW"]}
          titleSize={T}
          subSize={S}
        />
        <FlowLine id={ID} d="M788,200 L788,228" accent="violet" />
        <FlowLine id={ID} d="M788,316 L788,344" accent="violet" />
        <FlowLine id={ID} d="M788,416 L788,444" accent="violet" />
        <FlowLine id={ID} d="M788,516 L788,544" accent="violet" />

        {/* Plan doc updated */}
        <NodePanel
          x={320}
          y={536}
          w={276}
          h={88}
          accent="emerald"
          title="Plan doc updated:"
          sub={["items 1-7, 13-15, 17 marked DONE", "items 8, 20 stay gated"]}
          titleSize={T}
          subSize={S}
        />

        {/* Edges touching the plan doc */}
        <FlowLine id={ID} d="M257,168 L326,168" accent="cyan" width={2} />
        <FlowLine
          id={ID}
          d={orthoPath([
            [224, 136],
            [224, 76],
            [888, 76],
            [888, 136],
          ])}
          accent="violet"
          width={2}
        />
        <FlowLine
          id={ID}
          d={orthoPath([
            [320, 580],
            [298, 580],
            [298, 290],
            [257, 290],
          ])}
          accent="primary"
          dashed
          width={2}
        />
        <text
          x={308}
          y={500}
          className="fill-primary font-mono font-semibold"
          style={{ fontSize: S }}
        >
          update
        </text>

        {/* Codex hands off to Claude Code */}
        <FlowLine
          id={ID}
          d={orthoPath([
            [588, 388],
            [622, 388],
            [622, 168],
            [656, 168],
          ])}
          accent="red"
        />

        {/* Last PR to plan doc update */}
        <FlowLine id={ID} d="M656,580 L596,580" accent="emerald" />
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/**
 * Three independent integration layers, one per band on a shared
 * three-column grid: software (a query log row opens three views),
 * AI tool (one plan doc read by two tools that each open a PR), and
 * process (two phases that keep a queue current).
 */
export function ThreeIntegrationLayersDiagram({ caption }: DiagramProps) {
  const ID = "hnlay1";
  return (
    <DiagramLightbox
      caption={
        caption ??
        "Three kinds of integration in one phase, each its own chain. The software layer ties a query log row to three views, the AI-tool layer has two tools read one plan doc, and the process layer keeps the plan doc current."
      }
    >
      <EditorialFrame
        id={ID}
        w={920}
        h={802}
        eyebrow="Three integration layers"
        chips={[
          { label: "3 layers", accent: "primary" },
          { label: "one phase", accent: "muted" },
        ]}
        footerRight="Software · AI tool · process"
      >
        {/* Software */}
        <GroupBox x={24} y={64} w={872} h={294} label="Software Integration" accent="cyan" />
        <NodePanel
          x={40}
          y={186}
          w={252}
          h={72}
          accent="cyan"
          title="Flat 5-col Query Log"
          titleSize={T}
          subSize={S}
        />
        <NodePanel
          x={334}
          y={186}
          w={252}
          h={72}
          accent="cyan"
          emphasis
          title="Query Log row"
          sub={["= entry point"]}
          titleSize={T}
          subSize={S}
        />
        <FlowLine id={ID} d="M292,222 L334,222" accent="cyan" />
        <FlowLine id={ID} d="M586,222 L607,222" accent="cyan" arrow={false} />
        <path d="M607,136 L607,308" fill="none" className="stroke-cyan-500/50" strokeWidth="1.5" />
        <FlowLine id={ID} d="M607,136 L628,136" accent="cyan" />
        <FlowLine id={ID} d="M607,222 L628,222" accent="cyan" />
        <FlowLine id={ID} d="M607,308 L628,308" accent="cyan" />
        <NodePanel
          x={628}
          y={100}
          w={252}
          h={72}
          accent="cyan"
          title="/clients/:mac"
          sub={["full investigation"]}
          titleSize={T}
          subSize={S}
        />
        <NodePanel
          x={628}
          y={186}
          w={252}
          h={72}
          accent="cyan"
          title="/api/dns/domain/{etld1}"
          sub={["per-domain drawer"]}
          titleSize={T}
          subSize={S}
        />
        <NodePanel
          x={628}
          y={272}
          w={252}
          h={72}
          accent="cyan"
          title="?ip filter"
          sub={["same log, scoped"]}
          titleSize={T}
          subSize={S}
        />

        {/* AI tool */}
        <GroupBox x={24} y={378} w={872} h={222} label="AI-Tool Integration" accent="violet" />
        <NodePanel
          x={40}
          y={464}
          w={252}
          h={72}
          accent="violet"
          title="Plan doc (read-only)"
          titleSize={T}
          subSize={S}
        />
        <FlowLine id={ID} d="M292,500 L313,500" accent="violet" arrow={false} />
        <path d="M313,450 L313,550" fill="none" className="stroke-violet-500/50" strokeWidth="1.5" />
        <FlowLine id={ID} d="M313,450 L334,450" accent="violet" />
        <FlowLine id={ID} d="M313,550 L334,550" accent="violet" />
        <NodePanel
          x={334}
          y={414}
          w={252}
          h={72}
          accent="violet"
          title="Codex CLI"
          sub={["$20 ChatGPT Plus"]}
          titleSize={T}
          subSize={S}
        />
        <NodePanel
          x={334}
          y={514}
          w={252}
          h={72}
          accent="violet"
          title="Claude Code"
          titleSize={T}
          subSize={S}
        />
        <FlowLine id={ID} d="M586,450 L628,450" accent="red" />
        <FlowLine id={ID} d="M586,550 L628,550" accent="emerald" />
        <NodePanel
          x={628}
          y={414}
          w={252}
          h={72}
          accent="red"
          title="PR #5 (CI red)"
          titleSize={T}
          subSize={S}
        />
        <NodePanel
          x={628}
          y={514}
          w={252}
          h={72}
          accent="emerald"
          title="PR #5 (CI green)"
          sub={["+ PR #6"]}
          titleSize={T}
          subSize={S}
        />

        {/* Process */}
        <GroupBox x={24} y={620} w={872} h={138} label="Process Integration" accent="amber" />
        <NodePanel
          x={40}
          y={656}
          w={252}
          h={88}
          accent="amber"
          title="Phase 2: 18 findings,"
          sub={["20 deferred items"]}
          titleSize={T}
          subSize={S}
        />
        <NodePanel
          x={334}
          y={656}
          w={252}
          h={88}
          accent="amber"
          title="Phase 3: same session"
          sub={["ships Feature 1.1-1.3", "and 11 deferred items"]}
          titleSize={T}
          subSize={S}
        />
        <NodePanel
          x={628}
          y={656}
          w={252}
          h={88}
          accent="amber"
          title="Plan doc updated:"
          sub={["queue stays current"]}
          titleSize={T}
          subSize={S}
        />
        <FlowLine id={ID} d="M292,700 L334,700" accent="amber" />
        <FlowLine id={ID} d="M586,700 L628,700" accent="amber" />
      </EditorialFrame>
    </DiagramLightbox>
  );
}
