import React, { useEffect, useState } from "react";
import { calculateRisk } from "../../utils/riskCalculator";
import { extractLinks } from "../../utils/parser";
import RiskMeter from "./RiskMeter";
import Card from "../UI/Card";

const suspiciousKeywords = [
  "urgent",
  "verify",
  "password",
  "bank",
  "otp",
  "suspended",
  "login",
  "click here",
];

const EmailAnalyzer = () => {
  const [emailText, setEmailText] = useState("");
  const [score, setScore] = useState(null);
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [keywordsFound, setKeywordsFound] = useState([]);
  const [aiInsight, setAiInsight] = useState("");
  const [history, setHistory] = useState([]);

  const getRiskLevel = (score) => {
    if (score >= 80) return "Critical";
    if (score >= 60) return "High";
    if (score >= 40) return "Medium";
    return "Low";
  };

  const analyzeEmail = () => {
    if (!emailText.trim()) return;

    setLoading(true);

    setTimeout(() => {
      const risk = calculateRisk(emailText);
      const foundLinks = extractLinks(emailText);

      const foundKeywords =
        suspiciousKeywords.filter((word) =>
          emailText
            .toLowerCase()
            .includes(word.toLowerCase())
        );

      let insight =
        "This email appears relatively safe.";

      if (risk >= 70) {
        insight =
          "⚠ This email uses phishing-like urgency patterns and suspicious links.";
      } else if (risk >= 40) {
        insight =
          "⚠ Moderate suspicious behavior detected. Review sender and links carefully.";
      }

      setScore(risk);
      setLinks(foundLinks);
      setKeywordsFound(foundKeywords);
      setAiInsight(insight);

      setHistory((prev) => [
        {
          text:
            emailText.slice(0, 40) + "...",
          risk,
        },
        ...prev.slice(0, 4),
      ]);

      setLoading(false);
    }, 1200);
  };

  // auto scan when pasted large content
  useEffect(() => {
    if (emailText.length > 120) {
      analyzeEmail();
    }
  }, [emailText]);

  return (
    <Card title="📩 Email Threat Analyzer">
      <textarea
        className="form-control mb-3"
        rows="6"
        placeholder="Paste suspicious email content here..."
        value={emailText}
        onChange={(e) =>
          setEmailText(e.target.value)
        }
      />

      <button
        className="btn btn-success w-100"
        onClick={analyzeEmail}
        disabled={loading}
      >
        {loading
          ? "Scanning..."
          : "Analyze Email"}
      </button>

      {/* Loading */}
      {loading && (
        <div className="mt-3">
          <div className="progress">
            <div
              className="progress-bar progress-bar-striped progress-bar-animated"
              style={{ width: "100%" }}
            >
              Processing Threat...
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      {score !== null && !loading && (
        <div className="mt-4">
          <RiskMeter score={score} />

          <div className="mt-3">
            <span className="badge bg-danger">
              Risk Level:{" "}
              {getRiskLevel(score)}
            </span>
          </div>

          <div className="alert alert-warning mt-3">
            {aiInsight}
          </div>
        </div>
      )}

      {/* Keywords */}
      {keywordsFound.length > 0 && (
        <div className="mt-3">
          <h6>
            🚨 Suspicious Keywords
          </h6>
          <div className="d-flex flex-wrap gap-2">
            {keywordsFound.map(
              (word, index) => (
                <span
                  key={index}
                  className="badge bg-warning text-dark"
                >
                  {word}
                </span>
              )
            )}
          </div>
        </div>
      )}

      {/* Links */}
      {links.length > 0 && (
        <div className="mt-3">
          <h6>🔗 Detected Links</h6>
          <ul>
            {links.map(
              (link, index) => (
                <li key={index}>
                  {link}
                </li>
              )
            )}
          </ul>
        </div>
      )}

      {/* History */}
      {history.length > 0 && (
        <div className="mt-4">
          <h6>
            🕘 Recent Scans
          </h6>
          <ul className="small">
            {history.map(
              (item, index) => (
                <li key={index}>
                  {item.text} →{" "}
                  <strong>
                    {item.risk}%
                  </strong>
                </li>
              )
            )}
          </ul>
        </div>
      )}
    </Card>
  );
};

export default EmailAnalyzer;