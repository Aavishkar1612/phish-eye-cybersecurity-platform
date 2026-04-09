import React, { useEffect, useState } from "react";
import Card from "../UI/Card";
import RiskMeter from "./RiskMeter";

const suspiciousBrands = [
  "bank",
  "paypal",
  "google",
  "microsoft",
  "amazon",
];

const suspiciousTLDs = [
  ".xyz",
  ".top",
  ".click",
  ".ru",
];

const URLScanner = () => {
  const [url, setUrl] = useState("");
  const [score, setScore] = useState(null);
  const [loading, setLoading] =
    useState(false);
  const [reasons, setReasons] = useState([]);
  const [aiInsight, setAiInsight] =
    useState("");
  const [history, setHistory] = useState([]);

  const scanURL = () => {
    if (!url.trim()) return;

    setLoading(true);

    setTimeout(() => {
      let risk = 0;
      let findings = [];

      // protocol check
      if (url.includes("http://")) {
        risk += 40;
        findings.push(
          "Uses insecure HTTP protocol"
        );
      }

      // suspicious chars
      if (url.includes("@")) {
        risk += 20;
        findings.push(
          "Contains @ symbol"
        );
      }

      // long url
      if (url.length > 40) {
        risk += 10;
        findings.push(
          "Unusually long URL"
        );
      }

      // fake brand detection
      suspiciousBrands.forEach(
        (brand) => {
          if (
            url
              .toLowerCase()
              .includes(brand)
          ) {
            risk += 15;
            findings.push(
              `Possible ${brand} impersonation`
            );
          }
        }
      );

      // suspicious tld
      suspiciousTLDs.forEach((tld) => {
        if (
          url
            .toLowerCase()
            .includes(tld)
        ) {
          risk += 20;
          findings.push(
            `Suspicious TLD detected (${tld})`
          );
        }
      });

      risk = Math.min(risk, 100);

      let insight =
        "URL appears relatively safe.";

      if (risk >= 70) {
        insight =
          "🚨 High phishing probability. Domain spoofing indicators detected.";
      } else if (risk >= 40) {
        insight =
          "⚠ Moderate risk URL. Review domain carefully.";
      }

      setScore(risk);
      setReasons(findings);
      setAiInsight(insight);

      setHistory((prev) => [
        {
          url,
          risk,
        },
        ...prev.slice(0, 4),
      ]);

      setLoading(false);
    }, 1200);
  };

  // auto scan when pasted full URL
  useEffect(() => {
    if (
      url.startsWith("http") &&
      url.length > 20
    ) {
      scanURL();
    }
  }, [url]);

  return (
    <Card title="🌐 Threat URL Scanner">
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Paste suspicious URL..."
        value={url}
        onChange={(e) =>
          setUrl(e.target.value)
        }
      />

      <button
        className="btn btn-warning w-100"
        onClick={scanURL}
        disabled={loading}
      >
        {loading
          ? "Scanning..."
          : "Scan URL"}
      </button>

      {/* Loading */}
      {loading && (
        <div className="mt-3">
          <div className="progress">
            <div
              className="progress-bar progress-bar-striped progress-bar-animated"
              style={{ width: "100%" }}
            >
              Threat Intelligence Scan...
            </div>
          </div>
        </div>
      )}

      {/* Risk Meter */}
      {score !== null && !loading && (
        <div className="mt-4">
          <RiskMeter score={score} />
        </div>
      )}

      {/* AI Insight */}
      {aiInsight && (
        <div className="alert alert-warning mt-3">
          {aiInsight}
        </div>
      )}

      {/* Reasons */}
      {reasons.length > 0 && (
        <div className="mt-3">
          <h6>
            🚨 Risk Indicators
          </h6>
          <ul>
            {reasons.map(
              (reason, index) => (
                <li key={index}>
                  {reason}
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
            🕘 Recent URL Scans
          </h6>
          <ul className="small">
            {history.map(
              (item, index) => (
                <li key={index}>
                  {item.url} →{" "}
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

export default URLScanner;