/** Mission Control Phase 1.1 blog post diagrams: editorial SVG, themed to site colors */

import { DiagramLightbox } from "./diagram-lightbox";
import { EditorialFrame, NodePanel, FlowLine, elbowPath } from "./diagram-editorial";
import { GroupBox, Funnel } from "./diagram-group";

interface DiagramProps {
  caption?: string;
}

const T = 17;
const S = 12.5;

/**
 * Five waves as stacked rows: a live probe, two parallel backend agents,
 * two parallel frontend agents, two parallel reviewers, and a production
 * smoke test. Every edge between waves is all-to-all, so each hand-off is
 * a merge-then-split funnel instead of crossing lines.
 */
export function PersonaWaveDispatchDiagram({ caption }: DiagramProps) {
  const ID = "hnw1";
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The five-wave persona team dispatch. A live probe de-risks the wire shape, backend and frontend agents run in parallel, two reviewers check the result, and a production smoke test closes it out. The cyber IR reviewer caught the C-1 ship-blocker, and the smoke test caught two follow-up bugs."
      }
    >
      <EditorialFrame
        id={ID}
        w={920}
        h={902}
        eyebrow="The five-wave persona team"
        chips={[
          { label: "5 waves", accent: "primary" },
          { label: "C-1 ship-blocker", accent: "red" },
        ]}
        footerRight="Probe · build · review · smoke"
      >
        {/* Wave 0 */}
        <GroupBox x={244} y={64} w={432} h={138} label="Wave 0 probe" accent="cyan" badge={0} />
        <NodePanel
          x={264}
          y={100}
          w={392}
          h={88}
          accent="cyan"
          title="Live UDM 9.x probe"
          sub={["via UniFi MCP", "(found 3 wire-shape surprises)"]}
          titleSize={T}
          subSize={S}
        />
        <Funnel id={ID} fromXs={[460]} y1={188} toXs={[400, 520]} y2={260} trunkX={460} yMerge={213} ySplit={244} accent="emerald" />

        {/* Wave 1 */}
        <GroupBox x={24} y={224} w={872} h={138} label="Wave 1: backend (parallel)" accent="emerald" badge={1} />
        <NodePanel
          x={48}
          y={260}
          w={392}
          h={88}
          accent="emerald"
          title="Backend-Network"
          sub={["(VLAN, PF, ZBF, topology)"]}
          titleSize={T}
          subSize={S}
        />
        <NodePanel
          x={480}
          y={260}
          w={392}
          h={88}
          accent="emerald"
          title="Backend-Security"
          sub={["(port_forward_open,", "gravity_stale signals)"]}
          titleSize={T}
          subSize={S}
        />
        <Funnel id={ID} fromXs={[400, 520]} y1={348} toXs={[400, 520]} y2={420} trunkX={460} yMerge={373} ySplit={404} accent="violet" />

        {/* Wave 2 */}
        <GroupBox x={24} y={384} w={872} h={138} label="Wave 2: frontend (parallel)" accent="violet" badge={2} />
        <NodePanel
          x={48}
          y={420}
          w={392}
          h={88}
          accent="violet"
          title="Frontend-UX"
          sub={["(stat strip, tables, cards)"]}
          titleSize={T}
          subSize={S}
        />
        <NodePanel
          x={480}
          y={420}
          w={392}
          h={88}
          accent="violet"
          title="Frontend-D3-Viz"
          sub={["(Sankey, topology graph)"]}
          titleSize={T}
          subSize={S}
        />
        <Funnel id={ID} fromXs={[400, 520]} y1={508} toXs={[400, 520]} y2={580} trunkX={460} yMerge={533} ySplit={564} accent="amber" />

        {/* Wave 3 */}
        <GroupBox x={24} y={544} w={872} h={138} label="Wave 3: reviewers (parallel)" accent="amber" badge={3} />
        <NodePanel
          x={48}
          y={580}
          w={392}
          h={88}
          accent="amber"
          title="Network admin reviewer"
          titleSize={T}
          subSize={S}
        />
        <NodePanel
          x={480}
          y={580}
          w={392}
          h={88}
          accent="amber"
          emphasis
          title="Cyber IR analyst reviewer"
          sub={["(caught C-1 ship-blocker:", "port_forward_open silently green)"]}
          titleSize={T}
          subSize={S}
        />
        <Funnel id={ID} fromXs={[400, 520]} y1={668} toXs={[460]} y2={740} trunkX={460} yMerge={693} ySplit={724} accent="red" />

        {/* Wave 4 */}
        <GroupBox x={244} y={704} w={432} h={154} label="Wave 4: prod smoke" accent="red" badge={4} />
        <NodePanel
          x={264}
          y={740}
          w={392}
          h={104}
          accent="red"
          title="Restart-and-curl on live system"
          sub={["(caught 2 follow-up bugs:", "poll-run-tag mismatch,", "SSID join field mismatch)"]}
          titleSize={T}
          subSize={S}
        />
      </EditorialFrame>
    </DiagramLightbox>
  );
}

/**
 * The silent-green bug. Two poll jobs tag their rows with different
 * run ids; the evaluator filters on the inventory run id, matches zero
 * port-forward rows, and falls through to GREEN.
 */
export function PollRunMismatchDiagram({ caption }: DiagramProps) {
  const ID = "hnpr1";
  return (
    <DiagramLightbox
      caption={
        caption ??
        "How port_forward_open read GREEN. The port-forward rows carry run_X, the evaluator filters on the inventory run run_Y, so zero rows match and the check falls through to no exposed forwards."
      }
    >
      <EditorialFrame
        id={ID}
        w={920}
        h={552}
        eyebrow="The run_id mismatch"
        chips={[
          { label: "run_X vs run_Y", accent: "amber" },
          { label: "false GREEN", accent: "red" },
        ]}
        footerRight="Two jobs · one filter · zero rows"
      >
        {/* Polling layer */}
        <GroupBox x={140} y={64} w={640} h={140} label="Polling layer" accent="emerald" />
        <NodePanel
          x={156}
          y={100}
          w={290}
          h={88}
          accent="emerald"
          title="poll_port_forwards job"
          sub={["writes rows to port_forwards", "tagged with run_id = run_X"]}
          titleSize={T}
          subSize={S}
        />
        <NodePanel
          x={474}
          y={100}
          w={290}
          h={88}
          accent="emerald"
          title="poll_inventory job"
          sub={["writes rows to clients, vlans", "tagged with run_id = run_Y"]}
          titleSize={T}
          subSize={S}
        />
        <Funnel id={ID} fromXs={[301, 619]} y1={188} toXs={[460]} y2={264} trunkX={460} yMerge={216} ySplit={264} accent="red" />

        {/* Evaluator */}
        <GroupBox x={24} y={228} w={872} h={280} label="Evaluator (port_forward_open)" accent="red" />
        <NodePanel x={268} y={264} w={384} h={110} accent="red" title="" terminal align="left" titleSize={T} subSize={S}>
          <text x={288} y={318} className="fill-foreground font-mono" style={{ fontSize: 13 }}>
            <tspan className="fill-destructive font-semibold">SELECT</tspan> * <tspan className="fill-destructive font-semibold">FROM</tspan> port_forwards
          </text>
          <text x={288} y={340} className="fill-foreground font-mono" style={{ fontSize: 13 }}>
            <tspan className="fill-destructive font-semibold">WHERE</tspan> poll_run_id =
          </text>
          <text x={288} y={362} className="fill-foreground font-mono" style={{ fontSize: 13 }}>
            latest_completed_poll_run(&apos;poll_inventory&apos;)
          </text>
        </NodePanel>
        <FlowLine id={ID} d={elbowPath(268, 319, 126, 404, "h")} accent="red" />

        <NodePanel x={41} y={404} w={170} h={88} accent="red" title="= run_Y" titleSize={T} subSize={S} />
        <FlowLine id={ID} d="M211,448 L245,448" accent="red" />
        <NodePanel
          x={245}
          y={404}
          w={300}
          h={88}
          accent="red"
          title="0 rows match"
          sub={["(port_forwards rows are", "tagged run_X, not run_Y)"]}
          titleSize={T}
          subSize={S}
        />
        <FlowLine id={ID} d="M545,448 L579,448" accent="red" />
        <NodePanel
          x={579}
          y={404}
          w={300}
          h={88}
          accent="red"
          emphasis
          title="Falls through to"
          sub={["'no exposed forwards = GREEN'"]}
          titleSize={T}
          subSize={S}
        />
      </EditorialFrame>
    </DiagramLightbox>
  );
}
