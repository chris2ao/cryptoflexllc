/** Mission Control LOG LAKE panel blog post diagram: editorial SVG, themed to site colors */

import { DiagramLightbox } from "./diagram-lightbox";
import { EditorialFrame, NodePanel, FlowLine } from "./diagram-editorial";
import { GroupBox } from "./diagram-group";

interface DiagramProps {
  caption?: string;
}

const T = 17;
const S = 12.5;

/**
 * The query path: a GUI builder emits a structured DSL, the backend
 * compiler checks it against an identifier allowlist into a validated AST,
 * and the AST fans out to parameterized ClickHouse SQL, a display string,
 * and the window cap. The SQL is audited to SQLite; the capped query reads
 * the ClickHouse materialized view.
 */
export function LogLakeCompilerFlowDiagram({ caption }: DiagramProps) {
  return (
    <DiagramLightbox
      caption={
        caption ??
        "The LOG LAKE query path. The GUI builder emits a structured DSL, the backend compiler validates it against an identifier allowlist into an AST, and the AST fans out to parameterized SQL, a display string, and the window cap. The SQL is audited to SQLite, and the capped query reads the ClickHouse view."
      }
    >
      <EditorialFrame
        id="hnll1"
        w={920}
        h={652}
        eyebrow="LOG LAKE query path"
        chips={[
          { label: "Mode-A safe", accent: "emerald" },
          { label: "30d window cap", accent: "amber" },
        ]}
        footerRight="GUI · DSL · compiler · audit"
      >
        {/* Frontend */}
        <GroupBox x={24} y={64} w={583} h={124} label="Frontend (LogLakePage)" accent="cyan" />
        <NodePanel
          x={40}
          y={100}
          w={262}
          h={72}
          accent="cyan"
          title="GUI builder"
          sub={["(field, op, value)"]}
          titleSize={T}
          subSize={S}
        />
        <NodePanel
          x={329}
          y={100}
          w={262}
          h={72}
          accent="cyan"
          title="Structured DSL"
          sub={["(JSON body)"]}
          titleSize={T}
          subSize={S}
        />
        <FlowLine id="hnll1" d="M302,136 L329,136" accent="cyan" />
        <FlowLine id="hnll1" d="M460,172 L460,248" accent="cyan" />

        {/* Backend */}
        <GroupBox x={24} y={212} w={872} h={248} label="Backend query_compiler.py" accent="violet" />
        <NodePanel
          x={329}
          y={248}
          w={262}
          h={72}
          accent="violet"
          title="Identifier allowlist"
          sub={["(fields, ops, value types)"]}
          titleSize={T}
          subSize={S}
        />
        <NodePanel
          x={618}
          y={248}
          w={262}
          h={72}
          accent="violet"
          emphasis
          title="Validated AST"
          titleSize={T}
          subSize={S}
        />
        <FlowLine id="hnll1" d="M591,284 L618,284" accent="violet" />

        {/* AST fan-out bus */}
        <path d="M171,346 L749,346" fill="none" className="stroke-violet-500/50" strokeWidth="1.5" />
        <FlowLine id="hnll1" d="M749,320 L749,372" accent="violet" />
        <FlowLine id="hnll1" d="M460,346 L460,372" accent="violet" />
        <FlowLine id="hnll1" d="M171,346 L171,372" accent="violet" />

        <NodePanel
          x={40}
          y={372}
          w={262}
          h={72}
          accent="violet"
          title="Parameterized"
          sub={["ClickHouse SQL"]}
          titleSize={T}
          subSize={S}
        />
        <NodePanel
          x={329}
          y={372}
          w={262}
          h={72}
          accent="violet"
          title="SPL/KQL-style"
          sub={["display string"]}
          titleSize={T}
          subSize={S}
        />
        <NodePanel
          x={618}
          y={372}
          w={262}
          h={72}
          accent="violet"
          title="30d window cap"
          sub={["+ LIMIT clamp"]}
          titleSize={T}
          subSize={S}
        />

        {/* SQLite audit */}
        <GroupBox x={24} y={484} w={294} h={124} label="SQLite audit" accent="emerald" />
        <NodePanel
          x={40}
          y={520}
          w={262}
          h={72}
          accent="emerald"
          title="alembic 0015"
          sub={["(who/when/DSL/SQL/rows)"]}
          titleSize={T}
          subSize={S}
        />
        <FlowLine id="hnll1" d="M171,444 L171,520" accent="emerald" />

        {/* ClickHouse */}
        <GroupBox x={602} y={484} w={294} h={124} label="ClickHouse" accent="amber" />
        <NodePanel
          x={618}
          y={520}
          w={262}
          h={72}
          accent="amber"
          title="firewall_events MV"
          sub={["(typed off raw_syslog)"]}
          titleSize={T}
          subSize={S}
        />
        <FlowLine id="hnll1" d="M749,444 L749,520" accent="amber" />
      </EditorialFrame>
    </DiagramLightbox>
  );
}
