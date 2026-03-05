require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

// fail fast if the API key is missing to avoid silent runtime errors
if (!process.env.GEMINI_API_KEY) {
  throw new Error("Missing GEMINI_API_KEY in environment variables");
}

// single reusable gemini client instance for the application
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

module.exports = ai;