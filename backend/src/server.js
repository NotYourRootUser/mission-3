import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const app = express();
app.use(express.json());

app.use(cors());

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents:
      "Interview the user for the job the user specified. Ask the user one question at a time and wait for the user's response before asking the next question. Adjust your response to each question based on the answers the user gives you. Start with saying 'Tell me about yourself'.",
    config: {
      thinkingConfig: {
        thinkingLevel: ThinkingLevel.LOW,
      },
    },
  });
  console.log(response.text);
}

main();

app.post("/api/interview", async (req, res) => {
  const { jobTitle, conversation } = req.body;

  if (!jobTitle) {
    return res.status(400).json({ error: "Job title is required!" });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are interviewing a candidate for the position of ${jobTitle}. Here is the conversation so far:\n\n${conversation
        .map((msg) => `${msg.sender}: ${msg.message}`)
        .join("\n")}\n\nAsk the next question to the candidate.`,
      config: {
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.LOW,
        },
      },
    });

    res.json({ message: response.text });
  } catch (error) {
    console.error("Error generating interview question:", error);
    res.status(500).json({ error: "Failed to generate interview question" });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running...`);
});
