import React, { useState } from "react";
import Card from "../UI/Card";
import Button from "../UI/Button";

const EmailBuilder = ({ onSimulate }) => {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  const handleSimulate = () => {
    if (!subject || !body) {
      alert("Please fill all fields");
      return;
    }

    const simulationData = {
      subject,
      body,
      clicks: Math.floor(Math.random() * 50),
      submissions: Math.floor(Math.random() * 20),
    };

    onSimulate(simulationData);
  };

  return (
    <Card title="🧪 Phishing Email Builder">
      <input
        className="form-control mb-3"
        placeholder="Email Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />

      <textarea
        className="form-control mb-3"
        rows="4"
        placeholder="Email Body..."
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      <Button text="Run Simulation" variant="danger" onClick={handleSimulate} />
    </Card>
  );
};

export default EmailBuilder;