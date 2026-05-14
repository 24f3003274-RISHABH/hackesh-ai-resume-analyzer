const fs = require("fs");
const pdfParse = require("pdf-parse");
const axios = require("axios");
const Resume = require("../models/Resume");

const analyzeWithGemini = async (resumeText) => {
  const prompt = `
You are an expert AI Resume Analyzer.

Analyze this resume and return only JSON.

JSON format:
{
  "atsScore": number,
  "summary": "short summary",
  "strengths": ["point1", "point2"],
  "weaknesses": ["point1", "point2"],
  "missingSkills": ["skill1", "skill2"],
  "projectSuggestions": ["suggestion1", "suggestion2"],
  "improvedResumeTips": ["tip1", "tip2"],
  "jobRoles": ["role1", "role2"]
}

Resume:
${resumeText}
`;

  const response = await axios.post(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${process.env.GEMINI_API_KEY}`,
    {
      contents: [
        {
          parts: [{ text: prompt }],
        },
      ],
    }
  );

  const text =
    response.data.candidates[0].content.parts[0].text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

  return JSON.parse(text);
};

const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Please upload a PDF file" });
    }

    const fileBuffer = fs.readFileSync(req.file.path);
    const pdfData = await pdfParse(fileBuffer);
    const resumeText = pdfData.text;

    if (!resumeText || resumeText.length < 50) {
      return res.status(400).json({ message: "Could not read resume properly" });
    }

    const aiAnalysis = await analyzeWithGemini(resumeText);

    const resume = await Resume.create({
      fileName: req.file.originalname,
      resumeText,
      aiAnalysis,
    });

    fs.unlinkSync(req.file.path);

    res.status(201).json({
      message: "Resume analyzed successfully",
      resume,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Resume analysis failed",
      error: error.message,
    });
  }
};

const getAllResumes = async (req, res) => {
  try {
    const resumes = await Resume.find().sort({ createdAt: -1 });
    res.json(resumes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { uploadResume, getAllResumes };