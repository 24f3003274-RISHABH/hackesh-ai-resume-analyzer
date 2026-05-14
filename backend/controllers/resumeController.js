const fs = require("fs");
const pdfParse = require("pdf-parse");
const axios = require("axios");
const Resume = require("../models/Resume");

const analyzeWithGemini = async (resumeText) => {
  const prompt = `
You are an expert AI Resume Analyzer.

Analyze this resume and return ONLY valid JSON.

Format:
{
  "atsScore": 85,
  "summary": "short summary",
  "strengths": ["item1", "item2"],
  "weaknesses": ["item1", "item2"],
  "missingSkills": ["item1", "item2"],
  "projectSuggestions": ["item1", "item2"],
  "improvedResumeTips": ["item1", "item2"],
  "jobRoles": ["item1", "item2"]
}

Resume:
${resumeText}
`;

  const response = await axios.post(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
    {
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
    },
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  const rawText = response.data.candidates[0].content.parts[0].text;

  const cleanedText = rawText
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();

  return JSON.parse(cleanedText);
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
    console.error("Resume analysis error:", error.response?.data || error.message);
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