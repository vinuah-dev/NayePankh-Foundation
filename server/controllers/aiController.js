import { askGemini, askGeminiJson } from "../utils/gemini.js";
import { adminDb } from "../firebaseAdmin.js";
import { asyncHandler } from "../middleware/errorHandler.js";

const ORG = "NayePankh Foundation, an NGO working in education, awareness, community development and youth empowerment in India";

// PUBLIC — floating chatbot
export const volunteerAssistant = asyncHandler(async (req, res) => {
  const { message, history = [] } = req.body;
  if (!message) return res.status(400).json({ message: "Message is required" });

  let eventsContext = "";
  try {
    const snap = await adminDb.collection("events").where("status", "==", "upcoming").limit(5).get();
    const titles = snap.docs.map((d) => d.data().title);
    if (titles.length) eventsContext = `Current upcoming events: ${titles.join(", ")}.`;
  } catch { /* Firestore optional for the assistant */ }

  const convo = history.map((h) => `${h.role}: ${h.content}`).join("\n");
  const prompt = `You are the friendly AI assistant for ${ORG}.
Answer questions about volunteering, events, donations and the organisation in 2-4 short sentences.
Be warm and encouraging. ${eventsContext}
${convo ? `Conversation so far:\n${convo}\n` : ""}
User: ${message}`;
  res.json({ reply: await askGemini(prompt) });
});

// PUBLIC — recommend a volunteer role
export const recommendRole = asyncHandler(async (req, res) => {
  const { skills = [], interests = [], experience = "" } = req.body;
  const prompt = `Based on this volunteer profile for ${ORG}, recommend the single best-fit volunteer role.
Skills: ${skills.join(", ") || "none given"}
Interests: ${interests.join(", ") || "none given"}
Experience: ${experience || "none given"}
Respond ONLY as JSON: {"role": "<role title>", "reason": "<1-2 sentence reason>"}`;
  res.json(await askGeminiJson(prompt));
});

// PUBLIC — FAQ
export const faqAssistant = asyncHandler(async (req, res) => {
  const { question } = req.body;
  if (!question) return res.status(400).json({ message: "Question is required" });
  const prompt = `You are an FAQ assistant for ${ORG}. Answer clearly and concisely (max 4 sentences): ${question}`;
  res.json({ reply: await askGemini(prompt) });
});

// PUBLIC (volunteer) — auto-fill a "how I'll contribute" note for an event,
// personalised to the volunteer's skills.
export const eventFit = asyncHandler(async (req, res) => {
  const { eventTitle, category = "", skills = [] } = req.body;
  if (!eventTitle) return res.status(400).json({ message: "Event title is required" });
  const prompt = `A volunteer is registering for the event "${eventTitle}" (category: ${category}) at ${ORG}.
Their skills: ${skills.join(", ") || "general enthusiasm"}.
Write a warm, first-person note (2-3 sentences, "I ...") that they can send to the organisers explaining how they can contribute at this event using their skills. Keep it natural and specific.`;
  res.json({ note: await askGemini(prompt) });
});

// ADMIN — campaign content
export const campaignContent = asyncHandler(async (req, res) => {
  const { topic, tone = "inspiring" } = req.body;
  if (!topic) return res.status(400).json({ message: "Topic is required" });
  const prompt = `Write ${tone} social-media campaign content for ${ORG} about "${topic}".
Include a punchy headline, a 2-3 sentence body, a call to action, and 5 relevant hashtags.`;
  res.json({ content: await askGemini(prompt) });
});

// ADMIN — email writer
export const generateEmail = asyncHandler(async (req, res) => {
  const { purpose, audience = "volunteers" } = req.body;
  if (!purpose) return res.status(400).json({ message: "Purpose is required" });
  const prompt = `Write a professional, warm email from ${ORG} to ${audience}.
Purpose: ${purpose}
Include a subject line, greeting, body and sign-off as "Team NayePankh".`;
  res.json({ content: await askGemini(prompt) });
});

// ADMIN — event description generator
export const eventDescription = asyncHandler(async (req, res) => {
  const { eventName, category = "General" } = req.body;
  if (!eventName) return res.status(400).json({ message: "Event name is required" });
  const prompt = `For ${ORG}, generate details for an event named "${eventName}" (category: ${category}).
Respond ONLY as JSON:
{"description": "<2-3 sentence description>", "objectives": "<key objectives>", "requirements": "<what volunteers should bring or know>"}`;
  res.json(await askGeminiJson(prompt));
});

// PUBLIC (volunteer) — generate a certificate citation for an ended event.
export const certificate = asyncHandler(async (req, res) => {
  const { volunteerName, eventTitle, category = "", eventDescription = "" } = req.body;
  if (!volunteerName || !eventTitle) return res.status(400).json({ message: "volunteerName and eventTitle are required" });
  const prompt = `Write a formal, warm certificate citation (2-3 sentences) from ${ORG}, recognising the volunteer "${volunteerName}" for their valuable contribution to the event "${eventTitle}"${category ? ` (${category})` : ""}.${eventDescription ? ` Event context: ${eventDescription}.` : ""}
Speak about their dedication and impact specifically. Do NOT include any greeting, title, or signature — return only the citation sentences as plain text.`;
  res.json({ citation: await askGemini(prompt) });
});
