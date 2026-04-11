import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Card from "../components/UI/Card";
import Button from "../components/UI/Button";

const quizBank = {
  easy: [
    {
      id: 1,
      question: "Which is a common sign of a phishing email?",
      options: [
        "Known sender",
        "Urgent password request",
        "Secure website",
        "Official footer",
      ],
      answer: "Urgent password request",
      explanation:
        "Phishing emails create urgency to force quick decisions.",
    },
  ],
  medium: [
    {
      id: 2,
      question: "Which URL looks suspicious?",
      options: [
        "https://google.com",
        "https://secure-bank-login.xyz",
        "https://github.com",
        "https://openai.com",
      ],
      answer: "https://secure-bank-login.xyz",
      explanation:
        "Random domains + uncommon TLDs are strong phishing signals.",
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
        "Always verify domain — phishing pages mimic real ones.",
    },
  ],
};

const TrainingPage = () => {
  const [difficulty, setDifficulty] = useState("easy");
  const [questions, setQuestions] = useState(quizBank.easy);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(
    Number(localStorage.getItem("trainingScore")) || 0
  );
  const [finished, setFinished] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [timer, setTimer] = useState(30);
  const [selected, setSelected] = useState(null);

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
    setSelected(null);
  };

  const handleAnswer = (option) => {
    if (selected) return;

    setSelected(option);

    const current = questions[currentQuestion];

    if (option === current.answer) {
      setScore((prev) => prev + 1);
      setFeedback(`✅ ${current.explanation}`);
    } else {
      setFeedback(`❌ ${current.explanation}`);
    }

    setTimeout(handleNext, 2000);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setFeedback("");
      setTimer(30);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  const progress =
    ((currentQuestion + (finished ? 1 : 0)) /
      questions.length) *
    100;

  return (
    <div className="container py-4">
      <h2 className="mb-4 text-success fw-bold">
        🎮 Cyber Awareness Training
      </h2>

      {/* Progress */}
      <div className="mb-4">
        <div className="progress" style={{ height: 10 }}>
          <motion.div
            className="progress-bar bg-success"
            animate={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Difficulty */}
      <Card title="🎚 Difficulty">
        <div className="d-flex gap-2">
          {["easy", "medium", "hard"].map((lvl) => (
            <Button
              key={lvl}
              text={lvl.toUpperCase()}
              variant={
                difficulty === lvl ? "success" : "outline-light"
              }
              onClick={() => handleDifficultyChange(lvl)}
            />
          ))}
        </div>
      </Card>

      {/* QUIZ */}
      <div className="mt-4">
        {!finished ? (
          <Card title={`Q${currentQuestion + 1}`}>
            
            {/* TIMER */}
            <p
              style={{
                color:
                  timer < 10 ? "#ff4d4f" : "#00ff9f",
                fontWeight: "bold",
              }}
            >
              ⏱ {timer}s
            </p>

            {/* ✅ FIXED QUESTION UI */}
            <h4
              className="mb-4 fw-bold"
              style={{
                color: "#ffffff",
                lineHeight: "1.6",
                letterSpacing: "0.5px",
                textShadow: "0 0 6px rgba(255,255,255,0.1)",
              }}
            >
              {questions[currentQuestion].question}
            </h4>

            {/* OPTIONS */}
            <div className="d-grid gap-3">
              {questions[currentQuestion].options.map(
                (opt, i) => (
                  <motion.div key={i} whileHover={{ scale: 1.03 }}>
                    <Button
                      text={opt}
                      variant={
                        selected === opt
                          ? opt ===
                            questions[currentQuestion].answer
                            ? "success"
                            : "danger"
                          : "outline-light"
                      }
                      onClick={() => handleAnswer(opt)}
                    />
                  </motion.div>
                )
              )}
            </div>

            {/* FEEDBACK */}
            {feedback && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4 p-3 rounded"
                style={{
                  background: "rgba(0,255,159,0.1)",
                  border: "1px solid rgba(0,255,159,0.3)",
                  color: "#fff",
                }}
              >
                {feedback}
              </motion.div>
            )}
          </Card>
        ) : (
          <Card title="🏆 Completed">
            <h2 className="text-success">{score}</h2>
          </Card>
        )}
      </div>
    </div>
  );
};

export default TrainingPage;