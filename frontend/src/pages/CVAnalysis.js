import React, { useState } from "react";
import ScoreBar from "../components/ScoreBar";
import PDFViewer from "../components/PDFViewer";
import "./CVAnalysis.css";
import sampleCV from "../data/CV.pdf";

function CVAnalysis({ analysisData, onNewAnalysis }) {
  const [viewMode, setViewMode] = useState("general"); // "general" or "company"

  // Default analysis data for demonstration
  const defaultData = {
    fileName: "example_cv.pdf",
    overallScore: 75,
    companyAffinityScore: 82,
    companyInfo: "Tech startup looking for a Senior React Developer",
    modifiedPdfUrl: sampleCV,
    sections: [
      {
        title: "Professional Summary",
        generalScore: 85,
        companyScore: 90,
        generalFeedback:
          "Strong professional summary with clear career objectives.",
        companyFeedback:
          "Excellent alignment with startup culture and React development experience highlighted.",
        generalSuggestions: [
          "Consider adding specific achievements",
          "Quantify your impact where possible",
        ],
        companySuggestions: [
          "Emphasize startup experience more prominently",
          "Add specific React project examples",
        ],
      },
      {
        title: "Work Experience",
        generalScore: 80,
        companyScore: 88,
        generalFeedback: "Good work history with relevant positions.",
        companyFeedback:
          "Strong tech background with relevant React and JavaScript experience.",
        generalSuggestions: [
          "Add more quantifiable results",
          "Use action verbs consistently",
        ],
        companySuggestions: [
          "Highlight agile/startup methodologies used",
          "Showcase team collaboration in fast-paced environments",
        ],
      },
      {
        title: "Education",
        generalScore: 90,
        companyScore: 85,
        generalFeedback: "Excellent educational background clearly presented.",
        companyFeedback:
          "Solid educational foundation, though practical experience matters more for this role.",
        generalSuggestions: [
          "Consider adding relevant coursework",
          "Include GPA if above 3.5",
        ],
        companySuggestions: [
          "Add any bootcamps or online certifications",
          "Mention computer science or web development courses",
        ],
      },
      {
        title: "Skills",
        generalScore: 65,
        companyScore: 78,
        generalFeedback: "Skills section needs improvement.",
        companyFeedback:
          "Good match for React development, but could be better organized.",
        generalSuggestions: [
          "Add more technical skills",
          "Organize skills by category",
          "Include proficiency levels",
        ],
        companySuggestions: [
          "Prioritize React, TypeScript, and modern frameworks",
          "Add relevant tools like Redux, Next.js, GraphQL",
          "Include startup-relevant skills (MVP development, etc.)",
        ],
      },
      {
        title: "Formatting & Structure",
        generalScore: 70,
        companyScore: 75,
        generalFeedback: "Decent formatting but could be improved.",
        companyFeedback: "Format works well for tech roles, modern and clean.",
        generalSuggestions: [
          "Ensure consistent spacing",
          "Use bullet points effectively",
          "Check for typos",
        ],
        companySuggestions: [
          "Consider a more modern tech-focused template",
          "Add a GitHub/portfolio link prominently",
          "Use a single-column layout for ATS compatibility",
        ],
      },
    ],
  };

  const data = analysisData || defaultData;

  const getScoreColor = (score) => {
    if (score >= 80) return "#10b981";
    if (score >= 60) return "#3b82f6";
    if (score >= 40) return "#f59e0b";
    if (score >= 20) return "#ef4444";
    return "#991b1b";
  };

  const getScoreGrade = (score) => {
    if (score >= 80) return "A";
    if (score >= 60) return "B";
    if (score >= 40) return "C";
    if (score >= 20) return "D";
    return "E";
  };

  return (
    <div className="cv-analysis-container">
      <div className="analysis-header">
        <h1>CV Analysis Results</h1>
      </div>

      <div className="analysis-content-wrapper">
        <div className="analysis-left-panel">
          <div className="detailed-analysis">
            <div className="analysis-toggle">
              <h2>Analysis Overview</h2>
              <div className="toggle-buttons">
                <button
                  className={`toggle-button ${
                    viewMode === "general" ? "active" : ""
                  }`}
                  onClick={() => setViewMode("general")}
                >
                  <svg
                    className="toggle-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  General Score
                </button>
                <button
                  className={`toggle-button ${
                    viewMode === "company" ? "active" : ""
                  }`}
                  onClick={() => setViewMode("company")}
                >
                  <svg
                    className="toggle-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                  Company-Specific
                </button>
              </div>
            </div>

            <div className="overall-score-section">
              {viewMode === "general" ? (
                <>
                  <h2>Overall Score</h2>
                  <ScoreBar score={data.overallScore} animate={true} />
                </>
              ) : (
                <>
                  <h2>Company Affinity</h2>
                  <ScoreBar
                    score={data.companyAffinityScore || 0}
                    animate={true}
                  />
                </>
              )}
            </div>
          </div>

          <div className="detailed-analysis">
            <h2>Detailed Analysis</h2>
            <div className="analysis-sections">
              {data.sections.map((section, index) => {
                const currentScore =
                  viewMode === "general"
                    ? section.generalScore
                    : section.companyScore;
                const currentFeedback =
                  viewMode === "general"
                    ? section.generalFeedback
                    : section.companyFeedback;
                const currentSuggestions =
                  viewMode === "general"
                    ? section.generalSuggestions
                    : section.companySuggestions;

                return (
                  <div key={index} className="analysis-card">
                    <div className="card-header">
                      <h3>{section.title}</h3>
                      <div className="card-score">
                        <span
                          className="score-badge"
                          style={{
                            backgroundColor: getScoreColor(currentScore),
                          }}
                        >
                          {currentScore}
                        </span>
                        <span
                          className="grade-badge"
                          style={{
                            backgroundColor: getScoreColor(currentScore),
                          }}
                        >
                          {getScoreGrade(currentScore)}
                        </span>
                      </div>
                    </div>
                    <div className="card-body">
                      <div className="feedback">
                        <h4>Feedback</h4>
                        <p>{currentFeedback}</p>
                      </div>
                      {currentSuggestions && currentSuggestions.length > 0 && (
                        <div className="suggestions">
                          <h4>Suggestions for Improvement</h4>
                          <ul>
                            {currentSuggestions.map((suggestion, idx) => (
                              <li key={idx}>{suggestion}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                    <div className="section-score-bar">
                      <div
                        className="section-score-fill"
                        style={{
                          width: `${currentScore}%`,
                          backgroundColor: getScoreColor(currentScore),
                        }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="analysis-right-panel">
          <PDFViewer pdfUrl={data.modifiedPdfUrl} title="Modified CV" />
        </div>
      </div>

      <div className="analysis-actions">
        <button className="new-analysis-button" onClick={onNewAnalysis}>
          <svg
            className="button-icon"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
            />
          </svg>
          Analyze Another CV
        </button>
      </div>
    </div>
  );
}

export default CVAnalysis;
