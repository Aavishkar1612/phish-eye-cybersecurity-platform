import React, { useEffect, useState } from "react";
import Card from "../components/UI/Card";
import Button from "../components/UI/Button";

const quizBank = {
  easy: [
    {
      id: 1,
      question:
        "Which is a common sign of a phishing email?",
      options: [
        "Known sender",
        "Urgent password request",
        "Secure website",
        "Official footer",
      ],
      answer: "Urgent password request",
      explanation:
        "Phishing emails often create urgency to make users act without thinking.",
    },
  ],
  medium: [
    {
      id: 2,
      question:
        "Which URL looks suspicious?",
      options: [
        "https://google.com",
        "https://secure-bank-login.xyz",
        "https://github.com",
        "https://openai.com",
      ],
      answer: "https://secure-bank-login.xyz",
      explanation:
        "Suspicious domains often use random words + uncommon TLDs like .xyz.",
    },
  ],
  hard: [
    {
      id: 3,
      question:
        "A login page asks for OTP after password. What should you verify first?",
      options: [
        "Domain authenticity",
        "Page color",
        "Font style",
        "Browser theme",
      ],
      answer: "Domain authenticity",
      explanation:
        "Attackers frequently clone login pages. Always verify the exact domain.",
    },
  ],
};

const TrainingPage = () => {
  const [difficulty, setDifficulty] =
    useState("easy");

  const [questions, setQuestions] = useState(
    quizBank.easy
  );

  const [currentQuestion, setCurrentQuestion] =
    useState(0);

  const [score, setScore] = useState(
    Number(localStorage.getItem("trainingScore")) || 0
  );

  const [finished, setFinished] = useState(false);

  const [feedback, setFeedback] = useState("");

  const [timer, setTimer] = useState(30);

  const [badge, setBadge] = useState("");

  useEffect(() => {
    if (finished) return;

    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleNext();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentQuestion, finished]);

  useEffect(() => {
    localStorage.setItem("trainingScore", score);
  }, [score]);

  const handleDifficultyChange = (level) => {
    setDifficulty(level);
    setQuestions(quizBank[level]);
    setCurrentQuestion(0);
    setFinished(false);
    setFeedback("");
    setTimer(30);
  };

  const handleAnswer = (selected) => {
    const current = questions[currentQuestion];

    if (selected === current.answer) {
      setScore((prev) => prev + 1);
      setFeedback(
        `✅ Correct! ${current.explanation}`
      );
    } else {
      setFeedback(
        `❌ Incorrect. ${current.explanation}`
      );
    }

    setTimeout(() => {
      handleNext();
    }, 2000);
  };

  const handleNext = () => {
    if (
      currentQuestion < questions.length - 1
    ) {
      setCurrentQuestion((prev) => prev + 1);
      setFeedback("");
      setTimer(30);
    } else {
      setFinished(true);

      if (score >= 3) {
        setBadge("🏅 Phishing Expert");
      } else if (score >= 1) {
        setBadge("🎯 Cyber Defender");
      } else {
        setBadge("📘 Beginner");
      }
    }
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4 text-accent">
        🎮 Cyber Awareness Training
      </h2>

      {/* Difficulty */}
      <Card title="🎚 Difficulty Level">
        <div className="d-flex gap-3 flex-wrap">
          <Button
            text="Easy"
            onClick={() =>
              handleDifficultyChange("easy")
            }
          />
          <Button
            text="Medium"
            variant="warning"
            onClick={() =>
              handleDifficultyChange("medium")
            }
          />
          <Button
            text="Hard"
            variant="danger"
            onClick={() =>
              handleDifficultyChange("hard")
            }
          />
        </div>
      </Card>

      <div className="mt-4">
        {!finished ? (
          <Card
            title={`Question ${
              currentQuestion + 1
            } (${difficulty.toUpperCase()})`}
          >
            <p className="text-danger">
              ⏱ Time Left: {timer}s
            </p>

            <h5 className="mb-4">
              {
                questions[currentQuestion]
                  .question
              }
            </h5>

            <div className="d-grid gap-3">
              {questions[
                currentQuestion
              ].options.map(
                (option, index) => (
                  <Button
                    key={index}
                    text={option}
                    variant="outline-success"
                    className="text-start"
                    onClick={() =>
                      handleAnswer(option)
                    }
                  />
                )
              )}
            </div>

            {feedback && (
              <div className="mt-4 alert alert-info">
                {feedback}
              </div>
            )}
          </Card>
        ) : (
          <Card title="🏆 Training Completed">
            <h3>
              Score: {score}
            </h3>

            <p>{badge}</p>

            <p>
              Your progress is saved for
              future sessions.
            </p>
          </Card>
        )}
      </div>

      {/* Scenario Training */}
      <div className="mt-4">
        <Card title="🌍 Real-World Scenario">
          <div className="border rounded p-3 text-start">
            <strong>
              From:
            </strong>{" "}
            support@secure-bank-login.xyz
            <br />
            <strong>
              Subject:
            </strong>{" "}
            Urgent Account Verification
            <br />
            <p className="mt-2">
              Dear User, your account will
              be suspended unless you login
              immediately.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default TrainingPage;