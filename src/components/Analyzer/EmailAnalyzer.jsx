import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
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
  const [stage, setStage] = useState("");
  const [history, setHistory] = useState([]);

  const debounceRef = useRef(null);

  const getRiskLevel = (score) => {
    if (score >= 80) return "Critical";
    if (score >= 60) return "High";
    if (score >= 40) return "Medium";
    return "Low";
  };

  const getRiskColor = (score) => {
    if (score >= 80) return "danger";
    if (score >= 60) return "warning";
    if (score >= 40) return "info";
    return "success";
  };

  const generateInsight = (risk, keywords, links) => {
    if (risk >= 80)
      return "🚨 Highly likely phishing attack using urgency + spoofing techniques.";
    if (risk >= 60)
      return "⚠ Suspicious patterns detected. Verify sender and links carefully.";
    if (links.length > 0)
      return "🔗 Contains external links. Ensure domain authenticity.";
    if (keywords.length > 2)
      return "⚠ Contains multiple sensitive keywords.";
    return "✅ Email appears relatively safe.";
  };

  const analyzeEmail = () => {
    if (!emailText.trim()) return;

    setLoading(true);
    setScore(null);

    const stages = [
      "Parsing email content...",
      "Extracting links...",
      "Detecting keywords...",
      "Running AI analysis...",
      "Finalizing...",
    ];

    let step = 0;

    const interval = setInterval(() => {
      setStage(stages[step]);
      step++;

      if (step === stages.length) {
        clearInterval(interval);

        const risk = calculateRisk(emailText);
        const foundLinks = extractLinks(emailText);

        const foundKeywords = suspiciousKeywords.filter((word) =>
          emailText.toLowerCase().includes(word)
        );

        const insight = generateInsight(
          risk,
          foundKeywords,
          foundLinks
        );

        setScore(risk);
        setLinks(foundLinks);
        setKeywordsFound(foundKeywords);
        setAiInsight(insight);

        setHistory((prev) => [
          {
            text: emailText.slice(0, 50) + "...",
            risk,
            time: new Date().toLocaleTimeString(),
          },
          ...prev.slice(0, 4),
        ]);

        setLoading(false);
      }
    }, 400);
  };

  // 🔥 Debounced auto scan
  useEffect(() => {
    if (emailText.length < 120) return;

    clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      analyzeEmail();
    }, 800);

    return () => clearTimeout(debounceRef.current);
  }, [emailText]);

  return (
    <Card title="📩 Email Threat Analyzer">
      <textarea
        className="form-control mb-3"
        rows="6"
        placeholder="Paste suspicious email content..."
        value={emailText}
        onChange={(e) => setEmailText(e.target.value)}
      />

      <button
        className="btn btn-success w-100"
        onClick={analyzeEmail}
        disabled={loading}
      >
        {loading ? "Scanning..." : "Analyze Email"}
      </button>

      {/* Loading */}
      {loading && (
        <motion.div className="mt-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <p className="small text-muted">{stage}</p>
          <div className="progress">
            <div className="progress-bar progress-bar-striped progress-bar-animated" style={{ width: "100%" }} />
          </div>
        </motion.div>
      )}

      {/* Results */}
      {score !== null && !loading && (
        <motion.div className="mt-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <RiskMeter score={score} />

          <span className={`badge bg-${getRiskColor(score)} mt-2`}>
            Risk Level: {getRiskLevel(score)}
          </span>

          <div className="alert alert-secondary mt-3">
            {aiInsight}
          </div>
        </motion.div>
      )}

      {/* Keywords */}
      {keywordsFound.length > 0 && (
        <div className="mt-3">
          <h6>🚨 Keywords Detected</h6>
          <div className="d-flex flex-wrap gap-2">
            {keywordsFound.map((word, i) => (
              <span key={i} className="badge bg-warning text-dark">
                {word}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Links */}
      {links.length > 0 && (
        <div className="mt-3">
          <h6>🔗 Links</h6>
          <ul>
            {links.map((link, i) => (
              <li key={i}>
                <a href={link} target="_blank" rel="noreferrer">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* History */}
      {history.length > 0 && (
        <div className="mt-4">
          <h6>🕘 Recent Scans</h6>
          <ul className="small">
            {history.map((item, i) => (
              <li key={i}>
                {item.text} → <strong>{item.risk}%</strong>{" "}
                <span className="text-muted">({item.time})</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
};

export default EmailAnalyzer;