import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import Card from "../components/UI/Card";
import Button from "../components/UI/Button";

const Dashboard = () => {
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [trendData, setTrendData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Simulated API Call
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        // simulate backend delay
        await new Promise((resolve) => setTimeout(resolve, 1200));

        const apiResponse = {
          threatScore: 78,
          emailsScanned: 124,
          safeLinks: 89,
          activeThreats: 12,
          recentAlerts: [
            "Suspicious login attempt detected",
            "2 phishing emails flagged",
            "Unsafe URL scanned from inbox",
          ],
          trendData: [
            { day: "Mon", threats: 10 },
            { day: "Tue", threats: 15 },
            { day: "Wed", threats: 7 },
            { day: "Thu", threats: 20 },
            { day: "Fri", threats: 12 },
            { day: "Sat", threats: 9 },
            { day: "Sun", threats: 14 },
          ],
        };

        setStats(apiResponse);
        setTrendData(apiResponse.trendData);
      } catch (err) {
        setError("Failed to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();

    // Optional polling every 15 sec
    const interval = setInterval(fetchDashboardData, 15000);

    return () => clearInterval(interval);
  }, []);

  const getThreatMessage = (score) => {
    if (score >= 70) return "High Risk";
    if (score >= 40) return "Moderate Risk";
    return "System Safe";
  };

  const getThreatColor = (score) => {
    if (score >= 70) return "text-danger";
    if (score >= 40) return "text-warning";
    return "text-success";
  };

  if (loading) {
    return (
      <div className="container py-4">
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="container py-4">
        <div className="alert alert-secondary">
          No dashboard data available
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      {/* Heading */}
      <div className="mb-4">
        <h2 className="text-accent fw-bold">
          🔐 PhishEye Security Dashboard
        </h2>
        <p>Real-time phishing threat monitoring and simulation overview</p>
      </div>

      {/* Stats Cards */}
      <div className="row g-4">
        <div className="col-lg-3 col-md-6 col-sm-12">
          <Card title="Threat Score">
            <h1 className={getThreatColor(stats.threatScore)}>
              {stats.threatScore}%
            </h1>
            <p>{getThreatMessage(stats.threatScore)}</p>
          </Card>
        </div>

        <div className="col-lg-3 col-md-6 col-sm-12">
          <Card title="Emails Scanned">
            <h1>{stats.emailsScanned}</h1>
            <p>This week</p>
          </Card>
        </div>

        <div className="col-lg-3 col-md-6 col-sm-12">
          <Card title="Safe Links">
            <h1 className="text-success">
              {stats.safeLinks}%
            </h1>
            <p>Verified safe links</p>
          </Card>
        </div>

        <div className="col-lg-3 col-md-6 col-sm-12">
          <Card title="Active Threats">
            <h1 className="text-warning">
              {stats.activeThreats}
            </h1>
            <p>Currently monitored</p>
          </Card>
        </div>
      </div>

      {/* Threat Trend Chart */}
      <div className="mt-5">
        <Card title="📈 Weekly Threat Trend">
          <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="threats"
                  stroke="#00ff9f"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="mt-4">
        <Card title="⚡ Quick Actions">
          <div className="d-flex gap-3 flex-wrap">
            <Button
              text="Analyze Email"
              onClick={() => navigate("/analyzer")}
            />

            <Button
              text="Run Simulation"
              variant="danger"
              onClick={() => navigate("/simulation")}
            />

            <Button
              text="Start Training"
              variant="warning"
              onClick={() => navigate("/training")}
            />
          </div>
        </Card>
      </div>

      {/* Alerts */}
      <div className="mt-4">
        <Card title="🚨 Recent Alerts">
          {stats.recentAlerts.length === 0 ? (
            <p>No alerts found</p>
          ) : (
            <ul className="mb-0 text-start">
              {stats.recentAlerts.map((alert, index) => (
                <li key={index}>{alert}</li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;