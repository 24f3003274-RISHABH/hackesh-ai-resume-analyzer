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
        `${import.meta.env.VITE_API_URL}/api/resumes/upload`,
        formData
      );
      setAnalysis(res.data.resume.aiAnalysis);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const ListBox = ({ title, items, icon }) => (
    <div className="info-card">
      <h3>
        <span>{icon}</span> {title}
      </h3>
      <ul>
        {items?.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="app">
      <div className="orb orb1"></div>
      <div className="orb orb2"></div>

      <nav className="navbar">
        <div className="logo">⚡ Hackesh AI Resume Analyzer</div>
        <button className="nav-btn">AI Powered</button>
      </nav>

      <section className="hero">
        <div className="hero-left">
        <p className="tag">Hackesh AI Resume Analyzer</p>
          <h1>
            Analyze your resume with <span>Artificial Intelligence</span>
          </h1>

          <p className="subtitle">
            Upload your resume and instantly get ATS score, missing skills,
            improvement tips, project suggestions and suitable job roles.
          </p>

          <form className="upload-box" onSubmit={handleUpload}>
            <label className="file-drop">
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => setResume(e.target.files[0])}
              />
              <div className="upload-icon">📄</div>
              <h3>{resume ? resume.name : "Drop your resume PDF here"}</h3>
              <p>Only PDF files are supported</p>
            </label>

            <button className="analyze-btn" type="submit" disabled={loading}>
              {loading ? "Analyzing with AI..." : "Analyze Resume"}
            </button>
          </form>

          {error && <p className="error">{error}</p>}
        </div>

        <div className="hero-right">
          <div className="floating-card">
            <p>ATS Score</p>
            <h2>{analysis ? analysis.atsScore : "--"}/100</h2>
            <div className="score-bar">
              <div
                style={{ width: analysis ? `${analysis.atsScore}%` : "20%" }}
              ></div>
            </div>
          </div>

          <div className="mini-grid">
            <div>🚀 Fast Analysis</div>
            <div>🎯 Job Match</div>
            <div>🧠 AI Tips</div>
            <div>📊 ATS Report</div>
          </div>
        </div>
      </section>

      {analysis && (
        <section className="result-section">
          <div className="summary-card">
            <h2>AI Summary</h2>
            <p>{analysis.summary}</p>
          </div>

          <div className="result-grid">
            <ListBox title="Strengths" items={analysis.strengths} icon="✅" />
            <ListBox title="Weaknesses" items={analysis.weaknesses} icon="⚠️" />
            <ListBox
              title="Missing Skills"
              items={analysis.missingSkills}
              icon="🧩"
            />
            <ListBox
              title="Project Suggestions"
              items={analysis.projectSuggestions}
              icon="💡"
            />
            <ListBox
              title="Improvement Tips"
              items={analysis.improvedResumeTips}
              icon="🛠️"
            />
            <ListBox
              title="Suitable Job Roles"
              items={analysis.jobRoles}
              icon="💼"
            />
          </div>
        </section>
      )}
    </div>
  );
}

export default App;