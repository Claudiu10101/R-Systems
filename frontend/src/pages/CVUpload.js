import React, { useState, useRef } from "react";
import Toast from "../components/Toast";
import "./CVUpload.css";
import sampleCV from "../data/CV.pdf";

function CVUpload({ onAnalysisComplete }) {
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [toast, setToast] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [companyInfo, setCompanyInfo] = useState("");
  const [useMockData, setUseMockData] = useState(false);
  const fileInputRef = useRef(null);

  const showToast = (message, type = "info") => {
    setToast({ message, type });
  };

  const closeToast = () => {
    setToast(null);
  };

  // Mock API response generator
  const generateMockResponse = async () => {
    // Fetch sample PDF as blob
    const response = await fetch(sampleCV);
    const pdfBlob = await response.blob();

    return {
      fileName: file.name,
      overallScore: 75,
      companyAffinityScore: 82,
      companyInfo: companyInfo,
      modifiedPdfBlob: pdfBlob,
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
          generalFeedback:
            "Excellent educational background clearly presented.",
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
          companyFeedback:
            "Format works well for tech roles, modern and clean.",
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
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFileSelection(files[0]);
    }
  };

  const handleFileSelection = (selectedFile) => {
    if (selectedFile && selectedFile.type === "application/pdf") {
      setFile(selectedFile);
      closeToast();
    } else {
      showToast("Please select a valid PDF file", "error");
      setFile(null);
    }
  };

  const handleFileInputChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      handleFileSelection(selectedFile);
    }
  };

  const handleBrowseClick = () => {
    fileInputRef.current.click();
  };

  const handleUpload = async () => {
    if (!file) {
      showToast("Please select a file first", "warning");
      return;
    }

    if (!companyInfo.trim()) {
      showToast("Please provide company information", "warning");
      return;
    }

    setIsUploading(true);
    showToast("Uploading...", "info");

    try {
      let result;

      // Use mock data for local testing
      if (useMockData) {
        showToast("Using mock data for testing...", "info");
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 1500));
        result = await generateMockResponse();
      } else {
        // Create FormData to send the file
        const formData = new FormData();
        formData.append("cv", file);
        formData.append("companyInfo", companyInfo);

        // Call real API endpoint
        const response = await fetch(
          process.env.REACT_APP_BACKEND_URL + "/api/upload-cv",
          {
            method: "POST",
            body: formData,
          }
        );

        if (!response.ok) {
          showToast("Upload failed. Please try again.", "error");
          return;
        }

        // Check if response is multipart/form-data (JSON + binary PDF)
        const contentType = response.headers.get("content-type");

        if (contentType && contentType.includes("multipart/form-data")) {
          // Handle multipart response (JSON data + PDF file)
          const formData = await response.formData();
          const dataText = await formData.get("data").text();
          result = JSON.parse(dataText);

          // Get PDF blob directly
          const pdfBlob = formData.get("pdf");
          if (pdfBlob) {
            result.modifiedPdfBlob = pdfBlob;
          }
        } else {
          // Handle regular JSON response
          result = await response.json();
        }
      }

      showToast("CV uploaded successfully! Analyzing...", "success");
      console.log("Upload result:", result);

      // Create blob URL from PDF blob
      let modifiedPdfUrl = null;

      if (result.modifiedPdfBlob) {
        modifiedPdfUrl = URL.createObjectURL(result.modifiedPdfBlob);
      }

      // Navigate to results
      setTimeout(() => {
        if (onAnalysisComplete) {
          // Pass the result with the processed PDF URL
          onAnalysisComplete({
            ...result,
            modifiedPdfUrl: modifiedPdfUrl,
          });
        }
      }, 1000);
    } catch (error) {
      console.error("Upload error:", error);
      showToast("Error uploading file. Please try again.", "error");
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveFile = () => {
    setFile(null);
    closeToast();
    setCompanyInfo("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  return (
    <div className="cv-upload-container">
      <div className="cv-upload-header">
        <h1>CV Analyzer</h1>
        <p>Upload your CV in PDF format for instant analysis</p>

        {/* Mock Mode Toggle */}
        <div className="mock-mode-toggle">
          <label>
            <input
              type="checkbox"
              checked={useMockData}
              onChange={(e) => setUseMockData(e.target.checked)}
            />
            <span>Use Mock Data (Local Testing)</span>
          </label>
        </div>
      </div>

      <div
        className={`upload-area ${isDragging ? "dragging" : ""} ${
          file ? "has-file" : ""
        }`}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          onChange={handleFileInputChange}
          style={{ display: "none" }}
        />

        {!file ? (
          <div className="upload-prompt">
            <svg
              className="upload-icon"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            <h3>Drag and drop your CV here</h3>
            <p>or</p>
            <button className="browse-button" onClick={handleBrowseClick}>
              Browse Files
            </button>
          </div>
        ) : (
          <div className="file-preview">
            <svg
              className="file-icon"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
              />
            </svg>
            <div className="file-details">
              <h4>{file.name}</h4>
              <p>{formatFileSize(file.size)}</p>
            </div>
            <button className="remove-button" onClick={handleRemoveFile}>
              ✕
            </button>
          </div>
        )}
      </div>

      {file && (
        <div className="company-info-section">
          <label htmlFor="companyInfo" className="company-info-label">
            Company Information
          </label>
          <textarea
            id="companyInfo"
            className="company-info-input"
            placeholder="Describe the type of company and role you're applying for... (e.g., Tech startup looking for a Senior React Developer)"
            value={companyInfo}
            onChange={(e) => setCompanyInfo(e.target.value)}
            rows={4}
          />
          <p className="company-info-hint">
            This helps us tailor the CV analysis to your target position
          </p>
        </div>
      )}

      <div className="upload-actions">
        <button
          className="upload-button"
          onClick={handleUpload}
          disabled={!file || !companyInfo.trim() || isUploading}
        >
          {isUploading ? "Uploading..." : "Analyze CV"}
        </button>
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={closeToast}
          duration={toast.type === "info" && isUploading ? null : 3000}
        />
      )}
    </div>
  );
}

export default CVUpload;
