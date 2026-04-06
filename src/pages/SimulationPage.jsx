import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import EmailBuilder from "../components/Simulation/EmailBuilder";
import SimulationDashboard from "../components/Simulation/SimulationDashboard";
import AttackFlow from "../components/Simulation/AttackFlow";
import Card from "../components/UI/Card";
import Button from "../components/UI/Button";

const COLORS = ["#00ff9f", "#ff4d4f", "#ffc107"];

const campaignTemplates = [
  "🏦 Banking Scam",
  "📲 OTP Fraud",
  "💼 Job Scam",
];

const SimulationPage = () => {
  const [data, setData] = useState(null);

  const [metrics, setMetrics] = useState({
    users: 500,
    openRate: 72,
    ctr: 38,
    credentialRate: 18,
  });

  const [selectedTemplate, setSelectedTemplate] =
    useState("🏦 Banking Scam");

  const chartData = [
    { name: "Open Rate", value: metrics.openRate },
    { name: "CTR", value: metrics.ctr },
    { name: "Credential", value: metrics.credentialRate },
  ];

  const simulateCampaign = (template) => {
    setSelectedTemplate(template);

    // simulate behavior
    const users = Math.floor(Math.random() * 900) + 100;
    const openRate = Math.floor(Math.random() * 40) + 50;
    const ctr = Math.floor(Math.random() * 30) + 20;
    const credentialRate = Math.floor(
      Math.random() * 20
    ) + 10;

    setMetrics({
      users,
      openRate,
      ctr,
      credentialRate,
    });

    setData({
      template,
      users,
      openRate,
      ctr,
      credentialRate,
    });
  };

  const getAIInsight = () => {
    if (metrics.credentialRate > 20) {
      return "⚠ Users are submitting credentials frequently. Strengthen awareness training on fake login pages.";
    }

    if (metrics.ctr > 35) {
      return "⚠ High click-through detected. Improve suspicious link recognition training.";
    }

    return "✅ User awareness is improving. Continue periodic phishing simulations.";
  };

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-accent fw-bold">
          🧪 Phishing Simulation Lab
        </h2>
        <p>
          Simulate phishing campaigns, user behavior,
          and awareness outcomes.
        </p>
      </div>

      {/* Templates */}
      <div className="mb-4">
        <Card title="📂 Campaign Templates">
          <div className="d-flex flex-wrap gap-3">
            {campaignTemplates.map((template) => (
              <Button
                key={template}
                text={template}
                variant="warning"
                onClick={() =>
                  simulateCampaign(template)
                }
              />
            ))}
          </div>
        </Card>
      </div>

      {/* Main Grid */}
      <div className="row g-4">
        <div className="col-lg-6 col-md-12">
          <EmailBuilder onSimulate={setData} />
        </div>

        <div className="col-lg-6 col-md-12">
          <SimulationDashboard data={data} />
        </div>
      </div>

      {/* Metrics */}
      <div className="mt-4">
        <Card title="📊 Campaign Metrics">
          <div className="row text-center">
            <div className="col-md-3">
              <h4>{metrics.users}</h4>
              <p>Users Simulated</p>
            </div>

            <div className="col-md-3">
              <h4>{metrics.openRate}%</h4>
              <p>Open Rate</p>
            </div>

            <div className="col-md-3">
              <h4>{metrics.ctr}%</h4>
              <p>CTR</p>
            </div>

            <div className="col-md-3">
              <h4>{metrics.credentialRate}%</h4>
              <p>Credential Rate</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="mt-4 row g-4">
        <div className="col-lg-6">
          <Card title="📈 Performance Chart">
            <div style={{ height: 300 }}>
              <ResponsiveContainer>
                <BarChart data={chartData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#00ff9f" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <div className="col-lg-6">
          <Card title="🥧 Risk Breakdown">
            <div style={{ height: 300 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    outerRadius={100}
                    label
                  >
                    {chartData.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>

      {/* Attack Flow */}
      <div className="mt-4">
        <Card title="🔗 Interactive Attack Flow">
          <AttackFlow />
          <p className="mt-3">
            Drop-offs mostly occur at suspicious
            login pages.
          </p>
        </Card>
      </div>

      {/* AI Insights */}
      <div className="mt-4">
        <Card title="🤖 AI Insights">
          <p>{getAIInsight()}</p>
          <p>
            Template Used:{" "}
            <strong>{selectedTemplate}</strong>
          </p>
        </Card>
      </div>
    </div>
  );
};

export default SimulationPage;