import React, { useMemo, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  MarkerType,
} from "reactflow";
import "reactflow/dist/style.css";

const initialNodes = [
  {
    id: "1",
    data: {
      label: "🕵 Attacker",
      description:
        "Threat actor prepares phishing campaign",
    },
    position: { x: 50, y: 100 },
    style: {
      background: "#1f2937",
      color: "white",
      border: "1px solid #374151",
      borderRadius: "12px",
      padding: "10px",
      width: 180,
    },
  },
  {
    id: "2",
    data: {
      label: "📩 Phishing Email",
      description:
        "Fake email delivered to victim inbox",
    },
    position: { x: 300, y: 100 },
    style: {
      background: "#78350f",
      color: "white",
      borderRadius: "12px",
      width: 180,
    },
  },
  {
    id: "3",
    data: {
      label: "🖱 Victim Click",
      description:
        "Victim interacts with malicious link",
    },
    position: { x: 550, y: 100 },
    style: {
      background: "#1e3a8a",
      color: "white",
      borderRadius: "12px",
      width: 180,
    },
  },
  {
    id: "4",
    data: {
      label: "🔐 Credential Theft",
      description:
        "Sensitive credentials captured",
    },
    position: { x: 800, y: 100 },
    style: {
      background: "#7f1d1d",
      color: "white",
      borderRadius: "12px",
      width: 180,
    },
  },
];

const initialEdges = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
    animated: true,
    markerEnd: {
      type: MarkerType.ArrowClosed,
    },
  },
  {
    id: "e2-3",
    source: "2",
    target: "3",
    animated: true,
    markerEnd: {
      type: MarkerType.ArrowClosed,
    },
  },
  {
    id: "e3-4",
    source: "3",
    target: "4",
    animated: true,
    markerEnd: {
      type: MarkerType.ArrowClosed,
    },
  },
];

const AttackFlow = () => {
  const [selectedNode, setSelectedNode] =
    useState(null);

  const nodes = useMemo(
    () => initialNodes,
    []
  );

  const edges = useMemo(
    () => initialEdges,
    []
  );

  const onNodeClick = (_, node) => {
    setSelectedNode(node);
  };

  return (
    <div className="mt-4">
      {/* Flow Chart */}
      <div
        style={{
          height: 350,
          borderRadius: "16px",
          overflow: "hidden",
          border: "1px solid #ddd",
        }}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          fitView
          onNodeClick={onNodeClick}
        >
          <MiniMap />
          <Controls />
          <Background />
        </ReactFlow>
      </div>

      {/* Insights Panel */}
      {selectedNode && (
        <div className="mt-3 alert alert-info">
          <h6>
            Selected Stage:{" "}
            {selectedNode.data.label}
          </h6>
          <p className="mb-0">
            {
              selectedNode.data
                .description
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default AttackFlow;