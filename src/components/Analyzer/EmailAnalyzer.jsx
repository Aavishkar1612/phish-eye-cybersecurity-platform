import React, { useState } from "react";
import { calculateRisk } from "../../utils/riskCalculator";
import { extractLinks } from "../../utils/parser";
import RiskMeter from "./RiskMeter";
import Card from "../UI/Card";

const EmailAnalyzer = () => {
  const [emailText, setEmailText] = useState("");
  const [score, setScore] = useState(null);
  const [links, setLinks] = useState([]);

  const analyzeEmail = () => {
    const risk = calculateRisk(emailText);
    const foundLinks = extractLinks(emailText);

    setScore(risk);
    setLinks(foundLinks);
  };

  return (
    <Card title="📩 Email Analyzer">
      <textarea
        className="form-control mb-3"
        rows="5"
        placeholder="Paste suspicious email here..."
        value={emailText}
        onChange={(e) => setEmailText(e.target.value)}
      />

      <button className="btn btn-success" onClick={analyzeEmail}>
        Analyze Email
      </button>

      {score !== null && <RiskMeter score={score} />}

      {links.length > 0 && (
        <div className="mt-3">
          <h6>Detected Links:</h6>
          <ul>
            {links.map((link, index) => (
              <li key={index}>{link}</li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
};

export default EmailAnalyzer;