import React from "react";
import ReactFlow from "reactflow";
import "reactflow/dist/style.css";

const elements = [
  {
    id: "1",
    data: { label: "Attacker" },
    position: { x: 50, y: 100 },
  },
  {
    id: "2",
    data: { label: "Phishing Email" },
    position: { x: 250, y: 100 },
  },
  {
    id: "3",
    data: { label: "Victim Click" },
    position: { x: 450, y: 100 },
  },
  {
    id: "4",
    data: { label: "Credential Theft" },
    position: { x: 650, y: 100 },
  },
  {
    id: "e1-2",
    source: "1",
    target: "2",
    animated: true,
  },
  {
    id: "e2-3",
    source: "2",
    target: "3",
    animated: true,
  },
  {
    id: "e3-4",
    source: "3",
    target: "4",
    animated: true,
  },
];

const AttackFlow = () => {
  return (
    <div style={{ height: 300 }} className="mt-4 border rounded">
      <ReactFlow elements={elements} />
    </div>
  );
};

export default AttackFlow;