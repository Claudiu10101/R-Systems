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
      companyInfo: companyInfo,
      modifiedPdfBlob: pdfBlob,
      overallScore: 90,
      sections: [
        {
          title: "Contact Information",
          generalScore: 85,
          companyScore: null,
          generalFeedback:
            "The contact information is mostly complete and professional. It includes mobile, email, LinkedIn, and GitHub, which is excellent for a technical role.",
          companyFeedback: null,
          generalSuggestions: [
            "Consider customizing your LinkedIn URL to remove the numbers at the end (e.g., `linkedin.com/in/andrei-sebastian-duta`) for a cleaner look.",
            "Ensure your city and country are consistently placed. They appear in the header above the 'Summary' section, but traditionally belong closer to the direct contact details or are implied by the university location for students.",
          ],
          companySuggestions: [],
        },
        {
          title: "Top Skills",
          generalScore: 95,
          companyScore: null,
          generalFeedback:
            "The 'Top Skills' section highlights very strong and relevant technical competencies, particularly Kubernetes, GCP, and Reverse Engineering, which are in high demand.",
          companyFeedback: null,
          generalSuggestions: [
            "Consider expanding this section to include other key technologies mentioned throughout your resume, such as specific programming languages (Python, C++, C#), frameworks (Flask, ASP.Net), or ML libraries (scikit-learn, PyTorch). This could be done by merging with the 'Technical Summary' or creating a more comprehensive 'Skills' section.",
            "Categorize skills (e.g., 'Cloud/DevOps', 'Programming Languages', 'ML/AI', 'Web Frameworks') for easier readability if you decide to expand it significantly.",
          ],
          companySuggestions: [],
        },
        {
          title: "Languages",
          generalScore: 90,
          companyScore: null,
          generalFeedback:
            "This section clearly lists your language proficiencies, with 'Engleză (Full Professional)' being particularly valuable.",
          companyFeedback: null,
          generalSuggestions: [],
          companySuggestions: [],
        },
        {
          title: "Certifications",
          generalScore: 85,
          companyScore: null,
          generalFeedback:
            "Your certifications, especially the Cambridge English Certificate C2 and technical certifications like CCNA 1 and Database Programming, demonstrate initiative and foundational knowledge.",
          companyFeedback: null,
          generalSuggestions: [
            "If you have dates for when these certifications were obtained, consider adding them to provide context on their recency.",
          ],
          companySuggestions: [],
        },
        {
          title: "Summary",
          generalScore: 95,
          companyScore: null,
          generalFeedback:
            "This is an exceptionally strong summary. It's concise, impactful, and immediately highlights key achievements and strengths. The use of quantifiable results (sub-7% error, FTC World Championship, Kubernetes for hundreds of users) makes it very compelling.",
          companyFeedback: null,
          generalSuggestions: [
            "Ensure the 'FTC World Championship' achievement is briefly elaborated on in a projects/experience section if it's not already, or confirm it was a team achievement where your role was significant.",
          ],
          companySuggestions: [],
        },
        {
          title: "Technical Summary",
          generalScore: 95,
          companyScore: null,
          generalFeedback:
            "This section provides an excellent, at-a-glance overview of your technical stack and areas of expertise. It's very effective in quickly communicating your capabilities.",
          companyFeedback: null,
          generalSuggestions: [
            "Consider combining this with the 'Top Skills' section into a single, comprehensive 'Skills' section if you need to save space, using bullet points or categories for readability.",
          ],
          companySuggestions: [],
        },
        {
          title: "Experience",
          generalScore: 95,
          companyScore: null,
          generalFeedback:
            "Your experience section is outstanding for a student. Each role showcases significant technical depth, quantifiable achievements, and real-world impact. The diversity of experiences, from co-founding a startup to interning at CrowdStrike and Softwire, is highly impressive.",
          companyFeedback: null,
          generalSuggestions: [
            "For the 'Co-Founder' role, clarify the company name 'you'll get it.' If this is a placeholder, replace it with the actual company name. If it is the actual name, consider adding a brief descriptor to provide more context.",
            "While the content is strong, the resume currently spans 3 pages. For a student, aiming for a 1-2 page resume is critical. Review each bullet point for conciseness; can any be combined or rephrased to be shorter without losing impact? Focus on the most impressive results and skills.",
            "Ensure consistent formatting for bullet points and spacing between jobs to optimize for space if reducing length.",
          ],
          companySuggestions: [],
        },
        {
          title: "Education",
          generalScore: 90,
          companyScore: null,
          generalFeedback:
            "This section clearly lists your academic journey, including your current studies and an valuable Erasmus exchange program. The international experience adds an extra layer of appeal.",
          companyFeedback: null,
          generalSuggestions: [
            "If your GPA is strong (e.g., 3.5/4.0 or equivalent), consider adding it. Otherwise, omit it.",
            "You could list any relevant coursework, academic projects, or honors/awards if you have space, especially if they align with the roles you're seeking.",
          ],
          companySuggestions: [],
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

          // Get the JSON data (it's a string, not a blob)
          const dataText = formData.get("data");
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
