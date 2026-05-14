# Hackesh AI Resume Analyzer

![Project Preview](frontend/src/assets/hero.png)

## Overview

Hackesh AI Resume Analyzer is a polished full-stack web application that uses AI to analyze PDF resumes and generate actionable feedback. It reads resume text, calls Google Gemini for analysis, and returns structured output including ATS score, strengths, weaknesses, missing skills, project suggestions, and recommended job roles.

---

## Live Demo

- Frontend: https://hackesh-ai-resume-analyzer.vercel.app/
- Backend API: https://hackesh-ai-resume-analyzer.onrender.com
- GitHub repository: https://github.com/24f3003274-RISHABH/hackesh-ai-resume-analyzer
- YouTube demo: https://youtu.be/gED5RyGaMaQ

---

## Features

- Upload PDF resumes and parse resume text automatically
- Generate AI-driven resume reports with Gemini
- Display ATS score, summary, job roles, strengths, weaknesses, and improvement tips
- Responsive modern UI built with React and Tailwind CSS
- Backend persistence with MongoDB Atlas
- File uploads handled securely using Multer

---

## Tech Stack

- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js, Express
- Database: MongoDB Atlas via Mongoose
- AI: Google Gemini generative language API
- File parsing: pdf-parse
- Deployment: Vercel (frontend) and Render (backend)

---

## Repository Structure

- `backend/` - Express API server, resume controller, database connection, routes
- `frontend/` - React app, UI assets, upload form, analysis display

---

## Quick Start

### Prerequisites

- Node.js 20+ / npm
- MongoDB Atlas connection string
- Google Cloud API key with access to the Gemini generative language model

### Backend Setup

1. Create a `.env` file inside `backend/`
2. Add the following values:

```env
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_google_gemini_api_key
```

3. Install dependencies and start the backend:

```bash
cd backend
npm install
npm run dev
```

The API runs on `http://localhost:5000` by default.

### Frontend Setup

1. Install dependencies and start the frontend:

```bash
cd frontend
npm install
npm run dev
```

2. Open the local Vite URL shown in the terminal.

---

## API Endpoints

- `POST /api/resumes/upload`
  - Upload a PDF file using the `resume` field
  - Returns analyzed resume data and saved record
- `GET /api/resumes`
  - Retrieve all stored resume analysis entries

---

## How to Use

1. Open the hosted app or run locally.
2. Upload a PDF resume.
3. Click **Analyze Resume**.
4. Review the AI-generated career feedback.

---

## Notes

- Only PDF resume uploads are supported currently.
- Gemini API usage requires a valid Google Cloud API key and may incur costs.
- Temporary uploads are removed after processing to keep storage clean.

---

## License

This project is available under the ISC License.

