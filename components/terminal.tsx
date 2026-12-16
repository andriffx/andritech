import { CodeXml, Network, Radio, Server, Terminal, Workflow } from "lucide-react";

const nodes = [
  { icon: Server, label: "Infrastructure" },
  { icon: Workflow, label: "Automation" },
  { icon: CodeXml, label: "Web Tools" },
];

const engineeringNodes = [
  { icon: Network, label: "Connectivity" },
  { icon: Server, label: "Systems" },
  { icon: Radio, label: "Monitoring" },
];

export function Topology({ engineering = false }: { engineering?: boolean }) {
  return (
    <figure className="topology">
      <div className="topology-bar">
        <span><Terminal size={15} /> {engineering ? "service.delivery" : "ecosystem.topology"}</span>
        <span className="window-dots" aria-hidden="true"><i /><i /><i /></span>
      </div>
      <div className="topology-map">
        <div className="topology-root"><span><Network size={26} strokeWidth={1.65} /></span><strong>{engineering ? "Service delivery" : "AndriTech"}</strong></div>
        <div className="topology-tree">
          {(engineering ? engineeringNodes : nodes).map(({ icon: Icon, label }) => (
            <div key={label} className="topology-node">
              <span><Icon size={22} strokeWidth={1.6} /></span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
      <figcaption><span className="signal-dot" /> Conceptual overview</figcaption>
    </figure>
  );
}
