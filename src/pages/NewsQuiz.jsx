import React, { useState, useEffect } from "react";
import "../styles/quiz.css";

/* QUESTION BANK */
const questionBank = [
  {
    question: "Suspicious email asking password is safe.",
    answer: false,
    explanation: "❌ False — This is phishing.",
  },
  {
    question: "HTTPS websites are more secure than HTTP.",
    answer: true,
    explanation: "✔ True — HTTPS encrypts data.",
  },
  {
    question: "Using same password everywhere is secure.",
    answer: false,
    explanation: "❌ False — One leak compromises all accounts.",
  },
  {
    question: "Two-factor authentication improves security.",
    answer: true,
    explanation: "✔ True — Extra security layer.",
  },
  {
    question: "Public WiFi is safe for banking.",
    answer: false,
    explanation: "❌ False — Public networks are risky.",
  },
  {
    question: "Strong passwords should include symbols.",
    answer: true,
    explanation: "✔ True — Complex passwords are safer.",
  },
  {
    question: "Clicking unknown links is safe.",
    answer: false,
    explanation: "❌ False — Could be phishing or malware.",
  },
];

/* RANDOM QUESTIONS */
const getRandomQuestions = (count = 5) => {
  const shuffled = [...questionBank].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

function NewsQuiz() {
  const [quizData, setQuizData] = useState([]);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    setQuizData(getRandomQuestions(5));
  }, []);

  const handleAnswer = (index, value) => {
    setAnswers({
      ...answers,
      [index]: value,
    });
  };

  const calculateScore = () => {
    let score = 0;
    quizData.forEach((q, i) => {
      if (answers[i] === q.answer) score++;
    });
    return score;
  };

  /* LOAD NEW QUESTIONS */
  const loadNewQuestions = () => {
    setQuizData(getRandomQuestions(5));
    setAnswers({});
    setShowResult(false);
  };

  return (
    <div className="quiz-page">

      <h1>🧠 Cyber Security Quiz</h1>

      {/* QUESTIONS */}
      <div className="quiz-container">
        {quizData.map((q, index) => (
          <div className="quiz-card" key={index}>

            <h3>
              {index + 1}. {q.question}
            </h3>

            <div className="quiz-buttons">
              <button onClick={() => handleAnswer(index, true)}>
                True
              </button>

              <button onClick={() => handleAnswer(index, false)}>
                False
              </button>
            </div>

            {answers[index] !== undefined && (
              <p className="explanation">{q.explanation}</p>
            )}

          </div>
        ))}
      </div>

      {/* BUTTONS CENTER SAME ROW */}
      <div className="quiz-center-row">

        <button
          className="submit-btn"
          onClick={() => setShowResult(true)}
        >
          Submit Quiz
        </button>

        {showResult && (
          <button
            className="submit-btn"
            onClick={loadNewQuestions}
          >
            🔄 New Questions
          </button>
        )}

      </div>

      {/* SCORE CENTER */}
      {showResult && (
        <div className="quiz-center">
          <h2 className="score">
            🎯 Marks Scored: {calculateScore()} / {quizData.length}
          </h2>
        </div>
      )}

    </div>
  );
}

export default NewsQuiz;