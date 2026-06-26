// Groq AI helper (OpenAI-compatible API). Uses GROQ_API_KEY from env.
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL = "llama-3.3-70b-versatile";

const callGroq = async (prompt) => {
  if (!process.env.GROQ_API_KEY) {
    const err = new Error("AI is not configured. Set GROQ_API_KEY on the server.");
    err.status = 503;
    throw err;
  }
  const res = await fetch(GROQ_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || "AI request failed");
  return data.choices[0].message.content.trim();
};

// Returns plain text.
export const askGemini = async (prompt) => callGroq(prompt);

// Parses a JSON object out of the response (strips ``` fences if present).
export const askGeminiJson = async (prompt) => {
  const text = await callGroq(prompt + "\n\nRespond with ONLY valid JSON, no markdown, no code fences.");
  const clean = text.replace(/```json/gi, "").replace(/```/g, "").trim();
  try {
    return JSON.parse(clean);
  } catch {
    const match = clean.match(/\{[\s\S]*\}/);
    if (match) return JSON.parse(match[0]);
    throw new Error("Could not parse AI response");
  }
};