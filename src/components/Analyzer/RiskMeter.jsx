import React, { useEffect, useState } from "react";

const RiskMeter = ({ score = 0 }) => {
  const [animatedScore, setAnimatedScore] =
    useState(0);

  useEffect(() => {
    let current = 0;

    const interval = setInterval(() => {
      current += 2;

      if (current >= score) {
        current = score;
        clearInterval(interval);
      }

      setAnimatedScore(current);
    }, 15);

    return () => clearInterval(interval);
  }, [score]);

  const getRiskData = () => {
    if (score >= 80) {
      return {
        color: "danger",
        label: "Critical",
        icon: "🚨",
        message:
          "Immediate action required. High phishing probability detected.",
      };
    }

    if (score >= 60) {
      return {
        color: "warning",
        label: "High",
        icon: "⚠",
        message:
          "Suspicious content detected. Verify before interaction.",
      };
    }

    if (score >= 40) {
      return {
        color: "info",
        label: "Moderate",
        icon: "🔍",
        message:
          "Some indicators look suspicious.",
      };
    }

    return {
      color: "success",
      label: "Low",
      icon: "✅",
      message:
        "Minimal risk indicators found.",
    };
  };

  const risk = getRiskData();

  return (
    <div className="mt-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-2 flex-wrap gap-2">
        <h5 className="mb-0">
          {risk.icon} Risk Assessment
        </h5>

        <span
          className={`badge bg-${risk.color}`}
        >
          {risk.label}
        </span>
      </div>

      {/* Progress */}
      <div
        className="progress"
        style={{ height: "24px" }}
      >
        <div
          className={`progress-bar progress-bar-striped progress-bar-animated bg-${risk.color}`}
          style={{
            width: `${animatedScore}%`,
            transition:
              "width 0.4s ease",
          }}
        >
          {animatedScore}%
        </div>
      </div>

      {/* Description */}
      <div
        className={`alert alert-${risk.color} mt-3 mb-0`}
      >
        {risk.message}
      </div>
    </div>
  );
};

export default RiskMeter;