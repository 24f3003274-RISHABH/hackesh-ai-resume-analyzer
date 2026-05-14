import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState("");

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!resume) {
      setError("Please select a resume PDF");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resume);

    try {
      setLoading(true);
      setError("");
      setAnalysis(null);

      const res = await axios.post(
        "http://localhost:5000/api/resumes/upload",
        formData
      );

      setAnalysis(res.data.resume.aiAnalysis);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h1>AI Resume Analyzer</h1>
        <p>Upload your resume PDF and get ATS score, weaknesses, skills, and job role suggestions.</p>

        <form onSubmit={handleUpload}>
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setResume(e.target.files[0])}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Analyzing..." : "Analyze Resume"}
          </button>
        </form>

        {error && <p className="error">{error}</p>}

        {analysis && (
          <div className="result">
            <h2>ATS Score: {analysis.atsScore}/100</h2>

            <h3>Summary</h3>
            <p>{analysis.summary}</p>

            <h3>Strengths</h3>
            <ul>
              {analysis.strengths?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h3>Weaknesses</h3>
            <ul>
              {analysis.weaknesses?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h3>Missing Skills</h3>
            <ul>
              {analysis.missingSkills?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h3>Project Suggestions</h3>
            <ul>
              {analysis.projectSuggestions?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h3>Improvement Tips</h3>
            <ul>
              {analysis.improvedResumeTips?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h3>Suitable Job Roles</h3>
            <ul>
              {analysis.jobRoles?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;