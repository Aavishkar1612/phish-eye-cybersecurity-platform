import React from "react";
import Card from "../UI/Card";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  XAxis,
  YAxis,
  Bar,
} from "recharts";

const COLORS = [
  "#198754",
  "#ffc107",
  "#dc3545",
  "#0dcaf0",
];

const SimulationDashboard = ({ data }) => {
  if (!data) return null;

  const {
    subject,
    audience,
    difficulty,
    users = 0,
    opens = 0,
    clicks = 0,
    submissions = 0,
  } = data;

  const openRate = users
    ? ((opens / users) * 100).toFixed(1)
    : 0;

  const ctr = opens
    ? ((clicks / opens) * 100).toFixed(1)
    : 0;

  const submissionRate = clicks
    ? ((submissions / clicks) * 100).toFixed(1)
    : 0;

  const totalCompromiseRate = users
    ? ((submissions / users) * 100).toFixed(1)
    : 0;

  const getSeverity = () => {
    if (totalCompromiseRate >= 40) {
      return {
        label: "Critical",
        color: "danger",
        message:
          "🚨 Severe awareness gap detected. Immediate training required.",
      };
    }

    if (totalCompromiseRate >= 20) {
      return {
        label: "High",
        color: "warning",
        message:
          "⚠ Users remain vulnerable to credential phishing.",
      };
    }

    return {
      label: "Low",
      color: "success",
      message:
        "✅ Awareness level is improving.",
      };
  };

  const severity = getSeverity();

  const funnelData = [
    {
      name: "Users",
      value: users,
    },
    {
      name: "Opened",
      value: opens,
    },
    {
      name: "Clicked",
      value: clicks,
    },
    {
      name: "Submitted",
      value: submissions,
    },
  ];

  const pieData = [
    {
      name: "Safe Users",
      value: users - submissions,
    },
    {
      name: "Compromised",
      value: submissions,
    },
  ];

  return (
    <div className="mt-4">
      {/* Header Summary */}
      <Card title="📊 Campaign Intelligence Dashboard">
        <div className="row g-3">
          <div className="col-md-6">
            <p>
              <strong>Subject:</strong>{" "}
              {subject}
            </p>
            <p>
              <strong>Audience:</strong>{" "}
              {audience}
            </p>
            <p>
              <strong>Difficulty:</strong>{" "}
              {difficulty}
            </p>
          </div>

          <div className="col-md-6">
            <div
              className={`alert alert-${severity.color}`}
            >
              <strong>
                Threat Severity:
              </strong>{" "}
              {severity.label}
              <br />
              {severity.message}
            </div>
          </div>
        </div>
      </Card>

      {/* KPI Cards */}
      <div className="row g-4 mt-2">
        <div className="col-lg-3 col-md-6">
          <Card title="📬 Open Rate">
            <h3>{openRate}%</h3>
          </Card>
        </div>

        <div className="col-lg-3 col-md-6">
          <Card title="🖱 CTR">
            <h3>{ctr}%</h3>
          </Card>
        </div>

        <div className="col-lg-3 col-md-6">
          <Card title="🔐 Submission Rate">
            <h3>{submissionRate}%</h3>
          </Card>
        </div>

        <div className="col-lg-3 col-md-6">
          <Card title="🚨 Total Risk">
            <h3>{totalCompromiseRate}%</h3>
          </Card>
        </div>
      </div>

      {/* Charts */}
      <div className="row g-4 mt-2">
        {/* Funnel */}
        <div className="col-lg-6">
          <Card title="📈 Attack Funnel">
            <div style={{ height: 300 }}>
              <ResponsiveContainer>
                <BarChart data={funnelData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Compromise */}
        <div className="col-lg-6">
          <Card title="🥧 Compromise Ratio">
            <div style={{ height: 300 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    outerRadius={100}
                    label
                  >
                    {pieData.map(
                      (entry, index) => (
                        <Cell
                          key={index}
                          fill={
                            COLORS[index]
                          }
                        />
                      )
                    )}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>

      {/* AI Insights */}
      <div className="mt-4">
        <Card title="🤖 AI Behavioral Insights">
          <ul className="mb-0 text-start">
            <li>
              High click-through
              behavior observed.
            </li>
            <li>
              Users failed to
              identify spoofed
              domains.
            </li>
            <li>
              Credential capture
              success indicates
              training gaps.
            </li>
            <li>
              Recommend targeted
              phishing awareness
              training.
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
};

export default SimulationDashboard;