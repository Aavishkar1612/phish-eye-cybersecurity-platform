import React, { useState } from "react";
import Card from "../UI/Card";
import RiskMeter from "./RiskMeter";

const URLScanner = () => {
  const [url, setUrl] = useState("");
  const [score, setScore] = useState(null);

  const scanURL = () => {
    let risk = 0;

    if (url.includes("http://")) risk += 40;
    if (url.includes("@")) risk += 20;
    if (url.length > 30) risk += 10;

    setScore(Math.min(risk, 100));
  };

  return (
    <Card title="🌐 URL Scanner" className="mt-4">
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Enter URL..."
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button className="btn btn-warning" onClick={scanURL}>
        Scan URL
      </button>

      {score !== null && <RiskMeter score={score} />}
    </Card>
  );
};

export default URLScanner;