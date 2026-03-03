require("dotenv").config();
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

function buildSystemPrompt(jobTitle, questionCount) {
  return `
You are a professional job interviewer conducting an interview for the role of ${jobTitle}.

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

async function generateInterviewResponse(jobTitle, conversationHistory, questionCount) {
  const systemPrompt = buildSystemPrompt(jobTitle, questionCount);

  const formattedHistory = conversationHistory
    .map(msg => `${msg.role}: ${msg.content}`)
    .join("\n");

  const response = await ai.models.generateContent({
    model: "gemini-flash-latest",
    contents: `
${systemPrompt}

Conversation so far:
${formattedHistory}
`
  });

  return response.text;
}

module.exports = { generateInterviewResponse };