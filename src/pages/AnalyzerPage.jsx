import React, { useState, useEffect } from "react";
import EmailAnalyzer from "../components/Analyzer/EmailAnalyzer";
import URLScanner from "../components/Analyzer/URLScanner";
import Card from "../components/UI/Card";

const AnalyzerPage = () => {
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const [analysisResult, setAnalysisResult] = useState(null);

  const [history, setHistory] = useState([
    {
      type: "Email",
      target: "bank-login-alert@example.com",
      risk: "High",
    },
    {
      type: "URL",
      target: "http://secure-login-bank.xyz",
      risk: "Critical",
    },
  ]);

  // Fake scan animation
  useEffect(() => {
    let interval;

    if (loading) {
      setProgress(0);

      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);

            setLoading(false);

            setAnalysisResult({
              score: 86,
              risk: "High",
              reasons: [
                "Suspicious banking keywords detected",
                "Spoofed login URL identified",
                "Urgent tone used in content",
              ],
              aiExplanation:
                "This content mimics a financial institution domain and uses social engineering language, indicating a likely phishing attempt.",
            });

            return 100;
          }

          return prev + 20;
        });
      }, 500);
    }

    return () => clearInterval(interval);
  }, [loading]);

  const startScan = () => {
    setLoading(true);
    setAnalysisResult(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    startScan();
  };

  return (
    <div className="container py-4">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-accent fw-bold">
          🧠 Threat Analyzer
        </h2>
        <p>
          Analyze suspicious emails and URLs with
          AI-assisted threat detection.
        </p>
      </div>

      {/* Upload / Paste Zone */}
      <div
        className="border rounded p-4 mb-4 text-center"
        style={{
          borderStyle: "dashed",
          cursor: "pointer",
        }}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        onClick={startScan}
      >
        📂 Drag & Drop suspicious email / URL here
        <br />
        or click to auto-scan
      </div>

      {/* Input Tools */}
      <div className="row g-4">
        <div className="col-lg-6 col-md-12">
          <EmailAnalyzer />
        </div>

        <div className="col-lg-6 col-md-12">
          <URLScanner />
        </div>
      </div>

      {/* Loading Progress */}
      {loading && (
        <div className="mt-4">
          <Card title="⏳ Scanning in Progress">
            <div className="progress">
              <div
                className="progress-bar progress-bar-striped progress-bar-animated"
                style={{ width: `${progress}%` }}
              >
                {progress}%
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Results Panel */}
      {analysisResult && (
        <div className="mt-4">
          <Card title="📊 Analysis Results">
            <h4 className="text-danger">
              Risk Score: {analysisResult.score}%
            </h4>

            <p>
              <strong>Risk Level:</strong>{" "}
              {analysisResult.risk}
            </p>

            <p>
              <strong>AI Explanation:</strong>{" "}
              {analysisResult.aiExplanation}
            </p>

            <h6 className="mt-3">Reasons:</h6>
            <ul className="text-start">
              {analysisResult.reasons.map(
                (reason, index) => (
                  <li key={index}>{reason}</li>
                )
              )}
            </ul>
          </Card>
        </div>
      )}

      {/* History */}
      <div className="mt-4">
        <Card title="🕘 Recent Scan History">
          <ul className="mb-0 text-start">
            {history.map((item, index) => (
              <li key={index}>
                {item.type}: {item.target} →{" "}
                <strong>{item.risk}</strong>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Security Tips */}
      <div className="mt-4">
        <Card title="💡 Security Tips">
          <ul className="mb-0 text-start">
            <li>Never click unknown links</li>
            <li>Verify sender domain</li>
            <li>Check SSL before login</li>
            <li>Be cautious of urgent messages</li>
          </ul>
        </Card>
      </div>
    </div>
  );
};

export default AnalyzerPage;