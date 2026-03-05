const { generateInterviewResponse } = require("./services/geminiService");
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("client"));
const path = require("path");

app.use(express.static(path.join(__dirname, "../../client")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../../client", "index.html"));
});

app.post("/api/interview", async (req, res) => {
  const { jobTitle, conversation } = req.body;

  if (!jobTitle || typeof jobTitle !== "string" || !jobTitle.trim()) {
    return res.status(400).json({ error: "Valid job title is required." });
  }

  try {
    const questionCount = conversation.filter(
      (msg) => msg.role === "assistant"
    ).length;

    const aiMessage = await generateInterviewResponse(
      jobTitle,
      conversation,
      questionCount
    );

    res.json({ message: aiMessage });

  } catch (error) {
    console.error("Error generating interview response:", error);
    res.status(500).json({ error: "Failed to generate interview response" });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});