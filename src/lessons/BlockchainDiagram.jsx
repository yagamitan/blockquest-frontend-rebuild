import "./blockchain-diagram.css";

const diagrams = [
  { title: "Transaction lifecycle", stages: ["Submitted", "Checked", "Included", "Finalized"], note: "Each network defines its own confirmation rules." },
  { title: "Linked block references", stages: ["Block A", "Hash A", "Block B", "Hash B"], note: "Block B refers to the previous block's hash." },
  { title: "Confirmation depth", stages: ["Your block", "Next block", "Next block", "More depth"], note: "A deeper Bitcoin confirmation generally reduces reorganization risk." },
  { title: "Network agreement", stages: ["Propose", "Validate", "Agree"], note: "Consensus rules determine which valid history participants follow." },
  { title: "Ethereum fee estimate", stages: ["Gas used", "×", "Price per gas", "Fee"], note: "Actual fees depend on the transaction and network fee rules." },
  { title: "Explorer checklist", stages: ["Network", "Tx hash", "Status", "Fee"], note: "Use a trusted explorer. Never enter a private key." },
  { title: "Follow the evidence", stages: ["Find hash", "Check status", "Check address", "Check fee"], note: "A successful record does not verify an off-chain promise." },
];

export default function BlockchainDiagram({ section }) {
  const diagram = diagrams[section];
  if (!diagram) return null;
  return <figure className="chain-diagram">
    <figcaption>{diagram.title}</figcaption>
    <div className="chain-diagram__stages">
      {diagram.stages.map((stage, index) => <div className="chain-diagram__step" key={index}>
        {index > 0 && <span className="chain-diagram__arrow" aria-hidden="true">→</span>}
        <span className="chain-diagram__node">{stage}</span>
      </div>)}
    </div>
    <p>{diagram.note}</p>
  </figure>;
}
