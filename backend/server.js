const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/resumes", require("./routes/resumeRoutes"));

app.get("/", (req, res) => {
  res.send("AI Resume Analyzer API is running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
console.log("Gemini Key Loaded:", process.env.GEMINI_API_KEY ? "YES" : "NO");