import React from "react";

const RiskMeter = ({ score }) => {
  let color = "success";

  if (score > 70) color = "danger";
  else if (score > 40) color = "warning";

  return (
    <div className="mt-3">
      <h5>Risk Score</h5>

      <div className="progress">
        <div
          className={`progress-bar bg-${color}`}
          style={{ width: `${score}%` }}
        >
          {score}%
        </div>
      </div>
    </div>
  );
};

export default RiskMeter;