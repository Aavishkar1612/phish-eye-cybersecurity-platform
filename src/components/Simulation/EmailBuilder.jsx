import React, { useState } from "react";
import Card from "../UI/Card";
import Button from "../UI/Button";

const templates = {
  banking: {
    subject: "Urgent: Verify Your Bank Account",
    body: "Your account has been temporarily suspended. Click the link below to verify immediately.",
  },
  job: {
    subject: "Congratulations! Interview Selected",
    body: "You have been shortlisted for an urgent remote position. Login to continue.",
  },
  otp: {
    subject: "OTP Verification Required",
    body: "Please verify your OTP to avoid account restrictions.",
  },
};

const EmailBuilder = ({ onSimulate }) => {
  const [subject, setSubject] =
    useState("");
  const [body, setBody] =
    useState("");
  const [audience, setAudience] =
    useState("Employees");
  const [difficulty, setDifficulty] =
    useState("Medium");
  const [toast, setToast] =
    useState("");

  const handleTemplateSelect = (
    type
  ) => {
    setSubject(
      templates[type].subject
    );
    setBody(
      templates[type].body
    );
  };

  const getSimulationMultiplier =
    () => {
      switch (difficulty) {
        case "Easy":
          return 0.7;
        case "Hard":
          return 0.3;
        default:
          return 0.5;
      }
    };

  const handleSimulate = () => {
    if (
      !subject.trim() ||
      !body.trim()
    ) {
      setToast(
        "❌ Please fill all fields"
      );

      setTimeout(
        () => setToast(""),
        2500
      );

      return;
    }

    const multiplier =
      getSimulationMultiplier();

    const users =
      Math.floor(
        Math.random() * 500
      ) + 100;

    const opens = Math.floor(
      users *
        (0.5 + multiplier)
    );

    const clicks = Math.floor(
      opens * multiplier
    );

    const submissions =
      Math.floor(
        clicks * multiplier
      );

    const simulationData = {
      subject,
      body,
      audience,
      difficulty,
      users,
      opens,
      clicks,
      submissions,
    };

    onSimulate(
      simulationData
    );

    setToast(
      "✅ Simulation launched successfully"
    );

    setTimeout(
      () => setToast(""),
      2500
    );
  };

  return (
    <Card title="🧪 Phishing Campaign Builder">
      {/* Toast */}
      {toast && (
        <div className="alert alert-info">
          {toast}
        </div>
      )}

      {/* Templates */}
      <div className="mb-3">
        <label className="form-label">
          Templates
        </label>

        <div className="d-flex flex-wrap gap-2">
          <button
            className="btn btn-outline-warning btn-sm"
            onClick={() =>
              handleTemplateSelect(
                "banking"
              )
            }
          >
            🏦 Banking Scam
          </button>

          <button
            className="btn btn-outline-warning btn-sm"
            onClick={() =>
              handleTemplateSelect(
                "job"
              )
            }
          >
            💼 Job Scam
          </button>

          <button
            className="btn btn-outline-warning btn-sm"
            onClick={() =>
              handleTemplateSelect(
                "otp"
              )
            }
          >
            📲 OTP Fraud
          </button>
        </div>
      </div>

      {/* Subject */}
      <input
        className="form-control mb-3"
        placeholder="Email Subject"
        value={subject}
        onChange={(e) =>
          setSubject(
            e.target.value
          )
        }
      />

      {/* Body */}
      <textarea
        className="form-control mb-3"
        rows="5"
        placeholder="Email Body..."
        value={body}
        onChange={(e) =>
          setBody(
            e.target.value
          )
        }
      />

      {/* Audience */}
      <select
        className="form-select mb-3"
        value={audience}
        onChange={(e) =>
          setAudience(
            e.target.value
          )
        }
      >
        <option>
          Employees
        </option>
        <option>
          Students
        </option>
        <option>
          Customers
        </option>
      </select>

      {/* Difficulty */}
      <select
        className="form-select mb-3"
        value={difficulty}
        onChange={(e) =>
          setDifficulty(
            e.target.value
          )
        }
      >
        <option>Easy</option>
        <option>Medium</option>
        <option>Hard</option>
      </select>

      {/* Preview */}
      <div className="border rounded p-3 mb-3">
        <h6>
          📩 Preview
        </h6>
        <strong>
          Subject:
        </strong>{" "}
        {subject ||
          "No subject"}
        <p className="mt-2 mb-0">
          {body ||
            "No email content"}
        </p>
      </div>

      {/* Run */}
      <Button
        text="🚀 Run Simulation"
        variant="danger"
        onClick={
          handleSimulate
        }
      />
    </Card>
  );
};

export default EmailBuilder;