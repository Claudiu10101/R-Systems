import React, { useState, useEffect } from "react";
import "./App.css";
import CVUpload from "./pages/CVUpload";
import CVAnalysis from "./pages/CVAnalysis";

function App() {
  const [currentPage, setCurrentPage] = useState("upload"); // 'upload' or 'analysis'
  const [analysisData, setAnalysisData] = useState(null);

  // Cookie helper functions
  const setCookie = (name, value, days = 7) => {
    const expires = new Date();
    expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = `${name}=${encodeURIComponent(
      value
    )};expires=${expires.toUTCString()};path=/`;
  };

  const getCookie = (name) => {
    const nameEQ = name + "=";
    const ca = document.cookie.split(";");
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === " ") c = c.substring(1, c.length);
      if (c.indexOf(nameEQ) === 0) {
        return decodeURIComponent(c.substring(nameEQ.length, c.length));
      }
    }
    return null;
  };

  const deleteCookie = (name) => {
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/`;
  };

  // Load data from cookies on component mount
  useEffect(() => {
    const savedData = getCookie("cvAnalysisData");
    const savedPage = getCookie("currentPage");

    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        setAnalysisData(parsedData);
        if (savedPage === "analysis") {
          setCurrentPage("analysis");
        }
      } catch (error) {
        console.error("Error parsing cookie data:", error);
        deleteCookie("cvAnalysisData");
        deleteCookie("currentPage");
      }
    }
  }, []);

  const handleAnalysisComplete = (data) => {
    setAnalysisData(data);
    setCurrentPage("analysis");

    // Save to cookies (excluding blob URLs as they can't be serialized)
    const dataToSave = { ...data };
    // If modifiedPdfUrl is a blob URL, don't save it (it won't persist anyway)
    if (
      dataToSave.modifiedPdfUrl &&
      dataToSave.modifiedPdfUrl.startsWith("blob:")
    ) {
      delete dataToSave.modifiedPdfUrl;
    }

    setCookie("cvAnalysisData", JSON.stringify(dataToSave), 7);
    setCookie("currentPage", "analysis", 7);
  };

  const handleNewAnalysis = () => {
    setCurrentPage("upload");
    setAnalysisData(null);

    // Clear cookies
    deleteCookie("cvAnalysisData");
    deleteCookie("currentPage");
  };

  return (
    <div className="App">
      {currentPage === "upload" ? (
        <CVUpload onAnalysisComplete={handleAnalysisComplete} />
      ) : (
        <CVAnalysis
          analysisData={analysisData}
          onNewAnalysis={handleNewAnalysis}
        />
      )}
    </div>
  );
}

export default App;
