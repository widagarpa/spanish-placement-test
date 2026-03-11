import { useState, useEffect } from "react";
import { questions, levelColors, getResult } from "./data/questions";

// ─── Intro Screen ───
function IntroScreen({ onStart }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div
        className="max-w-lg w-full rounded-2xl p-8 text-center"
        style={{
          background: "linear-gradient(135deg, #1a1a2e, #16213e)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div className="text-6xl mb-4">🇪🇸</div>
        <h1
          className="text-3xl md:text-4xl font-bold mb-2"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Real Spanish
        </h1>
        <p className="text-lg text-slate-400 mb-6">Spanish Placement Test</p>
        <div className="text-left text-sm text-slate-300 mb-8 space-y-2 px-4">
          <p>📝 <strong>12 questions</strong> across 3 levels</p>
          <p>
            <span style={{ color: "#4ade80" }}>● Survival</span>{" "}
            <span style={{ color: "#facc15" }}>● Social</span>{" "}
            <span style={{ color: "#60a5fa" }}>● Pro</span>
          </p>
          <p>⏱️ Takes about <strong>5 minutes</strong></p>
          <p>🎯 Find your level and start learning</p>
        </div>
        <button
          onClick={onStart}
          className="w-full py-4 rounded-xl text-lg font-bold text-white cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg"
          style={{
            background: "linear-gradient(135deg, #a78bfa, #60a5fa)",
            border: "none",
          }}
        >
          Start Test →
        </button>
        <p className="text-xs text-slate-500 mt-4">
          By Daniel García · Real Spanish
        </p>
      </div>
    </div>
  );
}

// ─── Progress Bar ───
function ProgressBar({ current, total }) {
  const pct = ((current) / total) * 100;
  return (
    <div className="w-full mb-6">
      <div className="flex justify-between text-xs text-slate-400 mb-1">
        <span style={{ fontFamily: "monospace" }}>
          Question {current + 1} / {total}
        </span>
        <span style={{ fontFamily: "monospace" }}>{Math.round(pct)}%</span>
      </div>
      <div className="w-full h-2 rounded-full bg-slate-700 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${pct}%`,
            background: "linear-gradient(90deg, #a78bfa, #60a5fa)",
          }}
        />
      </div>
    </div>
  );
}

// ─── Question Screen ───
function QuestionScreen({ question, index, total, onAnswer }) {
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const levelColor = levelColors[question.level];

  const handleSelect = (optIndex) => {
    if (showResult) return;
    setSelected(optIndex);
    setShowResult(true);
  };

  const handleNext = () => {
    onAnswer(selected === question.correct, question.level);
    setSelected(null);
    setShowResult(false);
  };

  const optionLabels = ["A", "B", "C", "D"];

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <ProgressBar current={index} total={total} />

        <div
          className="rounded-2xl p-6 md:p-8"
          style={{
            background: "linear-gradient(135deg, #1a1a2e, #16213e)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {/* Level badge */}
          <div className="flex items-center gap-2 mb-4">
            <span
              className="px-3 py-1 rounded-full text-xs font-bold"
              style={{
                fontFamily: "monospace",
                backgroundColor: levelColor + "20",
                color: levelColor,
                border: `1px solid ${levelColor}40`,
              }}
            >
              {question.level}
            </span>
            <span className="text-xs text-slate-500" style={{ fontFamily: "monospace" }}>
              {question.topic}
            </span>
          </div>

          {/* Question */}
          <h2
            className="text-xl md:text-2xl font-bold mb-6 leading-relaxed"
            style={{ fontFamily: "Georgia, serif" }}
          >
            {question.question}
          </h2>

          {/* Options */}
          <div className="space-y-3">
            {question.options.map((opt, i) => {
              let borderColor = "rgba(255,255,255,0.08)";
              let bg = "rgba(255,255,255,0.03)";
              let textColor = "#e2e8f0";

              if (showResult) {
                if (i === question.correct) {
                  borderColor = "#4ade80";
                  bg = "rgba(74, 222, 128, 0.1)";
                  textColor = "#4ade80";
                } else if (i === selected && i !== question.correct) {
                  borderColor = "#f87171";
                  bg = "rgba(248, 113, 113, 0.1)";
                  textColor = "#f87171";
                }
              } else if (i === selected) {
                borderColor = "#a78bfa";
                bg = "rgba(167, 139, 250, 0.1)";
              }

              return (
                <button
                  key={i}
                  onClick={() => handleSelect(i)}
                  className="w-full text-left p-4 rounded-xl cursor-pointer transition-all duration-200 flex items-start gap-3"
                  style={{
                    background: bg,
                    border: `1px solid ${borderColor}`,
                    color: textColor,
                    fontFamily: "Georgia, serif",
                  }}
                >
                  <span
                    className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{
                      fontFamily: "monospace",
                      background: showResult && i === question.correct
                        ? "rgba(74, 222, 128, 0.2)"
                        : showResult && i === selected && i !== question.correct
                        ? "rgba(248, 113, 113, 0.2)"
                        : "rgba(255,255,255,0.06)",
                      color: showResult && i === question.correct
                        ? "#4ade80"
                        : showResult && i === selected && i !== question.correct
                        ? "#f87171"
                        : "#94a3b8",
                    }}
                  >
                    {optionLabels[i]}
                  </span>
                  <span className="text-base">{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {showResult && (
            <div
              className="mt-6 p-4 rounded-xl text-sm leading-relaxed"
              style={{
                background:
                  selected === question.correct
                    ? "rgba(74, 222, 128, 0.08)"
                    : "rgba(248, 113, 113, 0.08)",
                border: `1px solid ${
                  selected === question.correct
                    ? "rgba(74, 222, 128, 0.2)"
                    : "rgba(248, 113, 113, 0.2)"
                }`,
              }}
            >
              <p className="font-bold mb-1">
                {selected === question.correct ? "✅ Correct!" : "❌ Incorrect"}
              </p>
              <p className="text-slate-300">{question.explain}</p>
            </div>
          )}

          {/* Next button */}
          {showResult && (
            <button
              onClick={handleNext}
              className="mt-6 w-full py-3 rounded-xl text-base font-bold text-white cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
              style={{
                background: "linear-gradient(135deg, #a78bfa, #60a5fa)",
                border: "none",
              }}
            >
              {index < total - 1 ? "Next Question →" : "See Results →"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Bar Chart ───
function ScoreChart({ answers }) {
  const levels = ["Survival", "Social", "Pro"];
  const scores = levels.map((level) => {
    const levelAnswers = answers.filter((a) => a.level === level);
    const correct = levelAnswers.filter((a) => a.isCorrect).length;
    const total = questions.filter((q) => q.level === level).length;
    return { level, correct, total };
  });

  return (
    <div className="space-y-3">
      {scores.map(({ level, correct, total }) => (
        <div key={level}>
          <div className="flex justify-between text-sm mb-1">
            <span style={{ color: levelColors[level], fontFamily: "monospace" }}>
              {level}
            </span>
            <span className="text-slate-400" style={{ fontFamily: "monospace" }}>
              {correct}/{total}
            </span>
          </div>
          <div className="w-full h-3 rounded-full bg-slate-700 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700 ease-out"
              style={{
                width: `${(correct / total) * 100}%`,
                backgroundColor: levelColors[level],
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Results Screen ───
function ResultsScreen({ answers, onRetake }) {
  const score = answers.filter((a) => a.isCorrect).length;
  const result = getResult(score);

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div
        className="max-w-lg w-full rounded-2xl p-8 text-center"
        style={{
          background: "linear-gradient(135deg, #1a1a2e, #16213e)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div className="text-6xl mb-4">{result.emoji}</div>
        <h2
          className="text-3xl font-bold mb-2"
          style={{ fontFamily: "Georgia, serif" }}
        >
          {result.label}
        </h2>
        <p className="text-slate-400 mb-2">{result.description}</p>
        <p
          className="text-4xl font-bold mb-6"
          style={{
            fontFamily: "monospace",
            background: "linear-gradient(135deg, #a78bfa, #60a5fa)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {score} / 12
        </p>

        {/* Score breakdown */}
        <div
          className="rounded-xl p-5 mb-6 text-left"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <h3
            className="text-sm font-bold text-slate-400 mb-3"
            style={{ fontFamily: "monospace" }}
          >
            SCORE BREAKDOWN
          </h3>
          <ScoreChart answers={answers} />
        </div>

        {/* Recommended start */}
        <div
          className="rounded-xl p-4 mb-6"
          style={{
            background: "rgba(167, 139, 250, 0.08)",
            border: "1px solid rgba(167, 139, 250, 0.2)",
          }}
        >
          <p className="text-sm text-slate-400">Recommended starting point</p>
          <p className="text-lg font-bold" style={{ color: "#a78bfa" }}>
            {result.start}
          </p>
        </div>

        {/* CTA Buttons */}
        <a
          href="https://wa.me/573001620966"
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full py-4 rounded-xl text-lg font-bold text-white text-center transition-all duration-300 hover:scale-105 hover:shadow-lg mb-3 no-underline"
          style={{
            background: "linear-gradient(135deg, #25d366, #128c7e)",
            border: "none",
          }}
        >
          💬 Book a Class →
        </a>
        <button
          onClick={onRetake}
          className="w-full py-3 rounded-xl text-base font-bold cursor-pointer transition-all duration-200 hover:bg-white/10"
          style={{
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.15)",
            color: "#94a3b8",
          }}
        >
          🔄 Retake Test
        </button>

        <p className="text-xs text-slate-500 mt-6">
          Real Spanish · Daniel García
        </p>
      </div>
    </div>
  );
}

// ─── Shuffle utility ───
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Shuffle questions and randomize option order for each question
function prepareQuiz() {
  const shuffledQuestions = shuffle(questions);
  return shuffledQuestions.map((q) => {
    // Create indexed options so we can track the correct one
    const indexedOptions = q.options.map((opt, i) => ({
      text: opt,
      wasCorrect: i === q.correct,
    }));
    const shuffledOptions = shuffle(indexedOptions);
    const newCorrect = shuffledOptions.findIndex((o) => o.wasCorrect);
    return {
      ...q,
      options: shuffledOptions.map((o) => o.text),
      correct: newCorrect,
    };
  });
}

// ─── Main App ───
export default function App() {
  const [screen, setScreen] = useState("intro"); // intro | quiz | results
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [quizQuestions, setQuizQuestions] = useState([]);

  const startQuiz = () => {
    setQuizQuestions(prepareQuiz());
    setScreen("quiz");
    setCurrentQ(0);
    setAnswers([]);
  };

  const handleAnswer = (isCorrect, questionLevel) => {
    const newAnswers = [...answers, { isCorrect, level: questionLevel }];
    setAnswers(newAnswers);
    if (currentQ < quizQuestions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      setScreen("results");
    }
  };

  if (screen === "intro") {
    return <IntroScreen onStart={startQuiz} />;
  }

  if (screen === "quiz") {
    return (
      <QuestionScreen
        question={quizQuestions[currentQ]}
        index={currentQ}
        total={quizQuestions.length}
        onAnswer={handleAnswer}
      />
    );
  }

  return <ResultsScreen answers={answers} onRetake={startQuiz} />;
}
