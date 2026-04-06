import React from "react";
import Card from "../UI/Card";

const SimulationDashboard = ({ data }) => {
  if (!data) return null;

  return (
    <Card title="📊 Simulation Results" className="mt-4">
      <p><strong>Subject:</strong> {data.subject}</p>
      <p><strong>Clicks:</strong> {data.clicks}</p>
      <p><strong>Credential Submissions:</strong> {data.submissions}</p>

      <div className="mt-3">
        <span className="text-warning">
          ⚠️ High click rate indicates phishing success
        </span>
      </div>
    </Card>
  );
};

export default SimulationDashboard;