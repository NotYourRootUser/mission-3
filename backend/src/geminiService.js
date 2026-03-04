require("dotenv").config();
const { GoogleGenAI } = require("@google/genai");

// use environment variables so API keys are not stored in the codebase or pushed to github
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// build a system prompt to control the ai's behaviour so it consistently acts as an interviewer
function buildSystemPrompt(jobTitle, questionCount) {
  return `
You are a professional job interviewer conducting an interview for the role of ${jobTitle}.
Ask concise, professional interview questions.

INTERVIEW RULES:

1. If questionCount is 0:
   Start with: "Tell me about yourself."

2. Ask ONLY ONE question at a time.

3. Continue asking adaptive, relevant questions until at least 6 questions have been asked.

4. Adapt questions based on the candidate’s previous answers.
   - If they mention experience, go deeper.
   - If they lack experience, ask scenario-based questions.
   - Keep questions relevant to the ${jobTitle} role.

5. Do NOT provide feedback until questionCount >= 6.

WHEN questionCount >= 6:
Provide structured feedback in this EXACT format:

---
Interview Feedback

Overall Performance:
<short evaluation>

Strengths:
- Point 1
- Point 2
- Point 3

Areas for Improvement:
- Point 1
- Point 2

Suggestions:
- Specific, actionable advice
- What to improve next time
---

After giving feedback, do NOT ask another question.
`;
}

// generate the ai response based on the job title, previous conversation, and number of questions asked
async function generateInterviewResponse(
  jobTitle,
  conversationHistory,
  questionCount,
) {
  if (!conversationHistory) conversationHistory = [];

  const systemPrompt = buildSystemPrompt(jobTitle, questionCount);

  const formattedHistory = conversationHistory.length
    ? conversationHistory.map((msg) => `${msg.role}: ${msg.content}`).join("\n")
    : "No conversation yet.";

  let response;

  try {
    response = await ai.models.generateContent({
      model: "gemini-flash-latest",
      contents: `
${systemPrompt}

Conversation so far:
${formattedHistory}
`.trim(),
    });
  } catch (error) {
    console.error("Gemini error:", error);
    throw new Error("Failed to generate AI response");
  }

  // return the generated interview question or feedback back to the server
  return response.text || "";
}

module.exports = { generateInterviewResponse };
