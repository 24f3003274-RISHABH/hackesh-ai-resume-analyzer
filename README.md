# hackesh-ai-resume-analyzer

## AI Resume Analyzer

AI Resume Analyzer is a full-stack web application that lets users upload a PDF resume and receive an AI-powered analysis report. The app extracts text from the resume, sends it to Google Gemini, and returns structured feedback such as ATS score, strengths, weaknesses, missing skills, project suggestions, and more.

---

## Features

- Upload PDF resumes for analysis
- Extract resume text using `pdf-parse`
- Analyze resume content with Google Gemini AI
- Generate structured JSON feedback
- Display analysis results in a polished React + Tailwind UI
- Store analyzed resumes in MongoDB for history and review

---

## Tech Stack

- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js, Express
- Database: MongoDB via Mongoose
- File parsing: pdf-parse
- AI integration: Google Gemini generative language API
- File upload: multer

---

## Folder Structure

- `backend/` - Express API server, AI integration, database models
- `frontend/` - React user interface with resume upload and result display

---

## Getting Started

### Prerequisites

- Node.js 20+ / npm
- MongoDB instance (local or Atlas)
- Google Cloud API key with access to Gemini generative language

### Environment Setup

1. Create a `.env` file inside `backend/`
2. Add the following variables:

```env
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_google_gemini_api_key
```

### Install Dependencies

From the root project folder, install dependencies for both backend and frontend:

```bash
cd backend
npm install

cd ../frontend
npm install
```

### Run the Backend

```bash
cd backend
npm run dev
```

The backend starts on `http://localhost:5000` by default.

### Run the Frontend

```bash
cd frontend
npm run dev
```

Open the local Vite URL shown in the terminal to access the app.

---

## API Endpoints

- `POST /api/resumes/upload`
  - Upload a PDF resume using `resume` as the form field name
  - Returns AI analysis results and saved resume metadata
- `GET /api/resumes`
  - Retrieve a list of analyzed resume entries

---

## Usage

1. Open the frontend app in your browser.
2. Upload a PDF resume.
3. Click **Analyze Resume**.
4. Review the returned ATS score, summary, strengths, weaknesses, missing skills, project suggestions, and job role recommendations.

---

## Notes

- The app currently supports PDF resume uploads only.
- AI analysis depends on the Google Gemini API key and may incur usage costs.
- Remove temporary uploaded files after processing to prevent storage buildup.

---

## License

This project is released under the ISC License.

