import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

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
  const [refreshTimer, setRefreshTimer] = useState(15);

  const [animatedStats, setAnimatedStats] = useState({
    threatScore: 0,
    emailsScanned: 0,
    safeLinks: 0,
    activeThreats: 0,
  });

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      await new Promise((res) => setTimeout(res, 1000));

      const apiResponse = {
        threatScore: 78,
        emailsScanned: 124,
        safeLinks: 89,
        activeThreats: 12,
        recentAlerts: [
          { text: "Suspicious login attempt detected", type: "danger" },
          { text: "2 phishing emails flagged", type: "warning" },
          { text: "Unsafe URL scanned", type: "danger" },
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
      animateNumbers(apiResponse);
    } catch {
      setError("Failed to load dashboard data");
    } finally {
      setLoading(false);
      setRefreshTimer(15);
    }
  };

  const animateNumbers = (data) => {
    let i = 0;
    const interval = setInterval(() => {
      i += 2;

      setAnimatedStats({
        threatScore: Math.min(i, data.threatScore),
        emailsScanned: Math.min(i * 2, data.emailsScanned),
        safeLinks: Math.min(i, data.safeLinks),
        activeThreats: Math.min(i / 5, data.activeThreats),
      });

      if (i >= data.threatScore) clearInterval(interval);
    }, 20);
  };

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 15000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setRefreshTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 🔥 COLOR SYSTEM (no bootstrap dependency)
  const getThreatColor = (score) => {
    if (score >= 70) return "#ff4d4f";
    if (score >= 40) return "#ffb020";
    return "#00ff9f";
  };

  const getThreatMessage = (score) => {
    if (score >= 70) return "High Risk";
    if (score >= 40) return "Moderate Risk";
    return "System Safe";
  };

  const insights = [];
  if (stats?.threatScore > 70)
    insights.push("High threat level detected 🚨");
  if (stats?.activeThreats > 10)
    insights.push("Multiple active threats ongoing");
  if (stats?.safeLinks < 90)
    insights.push("Improve link verification rate");

  // 🔥 Skeleton
  if (loading) {
    return (
      <div className="container py-4">
        <Skeleton height={40} width={300} />
        <div className="row mt-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="col-md-3">
              <Skeleton height={120} />
            </div>
          ))}
        </div>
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

  return (
    <div className="container py-4">
      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 style={{ color: "#00ff9f", fontWeight: "700" }}>
            🔐 PhishEye Dashboard
          </h2>
          <p style={{ color: "#b0b3b8" }}>
            Live monitoring • Refresh in {refreshTimer}s
          </p>
        </div>

        {/* Live Indicator */}
        <motion.div
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          style={{
            color: "#00ff9f",
            fontWeight: "600",
          }}
        >
          ● LIVE
        </motion.div>
      </div>

      {/* STATS */}
      <div className="row g-4">
        {[
          {
            title: "Threat Score",
            value: `${Math.round(animatedStats.threatScore)}%`,
            color: getThreatColor(animatedStats.threatScore),
            sub: getThreatMessage(stats.threatScore),
          },
          {
            title: "Emails Scanned",
            value: Math.round(animatedStats.emailsScanned),
          },
          {
            title: "Safe Links",
            value: `${Math.round(animatedStats.safeLinks)}%`,
            color: "#00ff9f",
          },
          {
            title: "Active Threats",
            value: Math.round(animatedStats.activeThreats),
            color: "#ffb020",
          },
        ].map((item, i) => (
          <div key={i} className="col-md-3">
            <Card title={item.title}>
              <h1 style={{ color: item.color || "#fff" }}>
                {item.value}
              </h1>
              {item.sub && (
                <p style={{ color: "#b0b3b8" }}>{item.sub}</p>
              )}
            </Card>
          </div>
        ))}
      </div>

      {/* CHART */}
      <div className="mt-5">
        <Card title="📈 Threat Trend">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid stroke="rgba(255,255,255,0.08)" />
              <XAxis dataKey="day" stroke="#b0b3b8" />
              <YAxis stroke="#b0b3b8" />
              <Tooltip
                contentStyle={{
                  background: "#1a1d24",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#fff",
                }}
              />

              <Line
                type="monotone"
                dataKey="threats"
                stroke="#00ff9f"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* INSIGHTS */}
      <div className="mt-4">
        <Card title="🧠 Smart Insights">
          {insights.length === 0 ? (
            <p style={{ color: "#00ff9f" }}>All systems stable ✅</p>
          ) : (
            insights.map((i, idx) => (
              <p key={idx} style={{ color: "#ffb020" }}>
                👉 {i}
              </p>
            ))
          )}
        </Card>
      </div>

      {/* ACTIONS */}
      <div className="mt-4">
        <Card title="⚡ Quick Actions">
          <div className="d-flex gap-3 flex-wrap">
            <Button text="Analyze Email" onClick={() => navigate("/analyzer")} />
            <Button text="Simulation" variant="danger" onClick={() => navigate("/simulation")} />
            <Button text="Training" variant="warning" onClick={() => navigate("/training")} />
          </div>
        </Card>
      </div>

      {/* ALERTS */}
      <div className="mt-4">
        <Card title="🚨 Alerts">
          {stats.recentAlerts.map((alert, i) => (
            <div
              key={i}
              style={{
                background:
                  alert.type === "danger"
                    ? "rgba(255,77,79,0.15)"
                    : "rgba(255,176,32,0.15)",
                border: `1px solid ${
                  alert.type === "danger"
                    ? "rgba(255,77,79,0.4)"
                    : "rgba(255,176,32,0.4)"
                }`,
                color:
                  alert.type === "danger" ? "#ff4d4f" : "#ffb020",
                padding: "10px 14px",
                borderRadius: "8px",
                marginBottom: "10px",
              }}
            >
              {alert.text}
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;