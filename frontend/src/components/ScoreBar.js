import React, { useState, useEffect } from "react";
import "./ScoreBar.css";

function ScoreBar({ score, animate = true }) {
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    if (animate) {
      const duration = 2000; // 2 seconds
      const steps = 60;
      const increment = score / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= score) {
          setDisplayScore(score);
          clearInterval(timer);
        } else {
          setDisplayScore(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    } else {
      setDisplayScore(score);
    }
  }, [score, animate]);

  const getScoreGrade = (score) => {
    if (score >= 80) return "A";
    if (score >= 60) return "B";
    if (score >= 40) return "C";
    if (score >= 20) return "D";
    return "E";
  };

  const getScoreColor = (score) => {
    if (score >= 80) return "#10b981"; // Green
    if (score >= 60) return "#3b82f6"; // Blue
    if (score >= 40) return "#f59e0b"; // Orange
    if (score >= 20) return "#ef4444"; // Red
    return "#991b1b"; // Dark Red
  };

  const sections = [
    { label: "E", min: 0, max: 20, color: "#991b1b" },
    { label: "D", min: 20, max: 40, color: "#ef4444" },
    { label: "C", min: 40, max: 60, color: "#f59e0b" },
    { label: "B", min: 60, max: 80, color: "#3b82f6" },
    { label: "A", min: 80, max: 100, color: "#10b981" },
  ];

  const currentGrade = getScoreGrade(displayScore);
  const currentColor = getScoreColor(displayScore);

  return (
    <div className="score-bar-container">
      <div className="score-display">
        <div className="score-number" style={{ color: currentColor }}>
          {displayScore}
        </div>
        <div className="score-label">
          <span
            className="score-grade"
            style={{ backgroundColor: currentColor }}
          >
            {currentGrade}
          </span>
          <span className="score-text">Overall Score</span>
        </div>
      </div>

      <div className="score-bar-wrapper">
        <div className="score-sections">
          {sections.map((section, index) => (
            <div
              key={section.label}
              className={`score-section ${
                displayScore >= section.min && displayScore < section.max
                  ? "active"
                  : ""
              } ${displayScore >= section.max ? "completed" : ""}`}
              style={{
                flex: section.max - section.min,
                backgroundColor:
                  displayScore >= section.min ? section.color : "#e5e7eb",
                opacity: displayScore >= section.min ? 1 : 0.3,
              }}
            >
              <span className="section-label">{section.label}</span>
            </div>
          ))}
        </div>
        <div
          className="score-progress"
          style={{ width: `${displayScore}%` }}
        ></div>
      </div>

      <div className="score-markers">
        <span>0</span>
        <span>20</span>
        <span>40</span>
        <span>60</span>
        <span>80</span>
        <span>100</span>
      </div>
    </div>
  );
}

export default ScoreBar;
