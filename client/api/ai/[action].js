import { askGroq, askGroqJson } from "../_groq.js";

const ORG = "NayePankh Foundation, an NGO working in education, awareness, community development and youth empowerment in India";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ message: "Method not allowed" });
  const { action } = req.query;
  const b = req.body || {};
  try {
    switch (action) {
      case "assistant": {
        const { message, history = [] } = b;
        if (!message) return res.status(400).json({ message: "Message is required" });
        const convo = history.map((h) => `${h.role}: ${h.content}`).join("\n");
        const prompt = `You are the friendly AI assistant for ${ORG}.
Answer questions about volunteering, events, donations and the organisation in 2-4 short sentences. Be warm and encouraging.
${convo ? `Conversation so far:\n${convo}\n` : ""}User: ${message}`;
        return res.json({ reply: await askGroq(prompt) });
      }
      case "recommend-role": {
        const { skills = [], interests = [], experience = "" } = b;
        const prompt = `Based on this volunteer profile for ${ORG}, recommend the single best-fit volunteer role.
Skills: ${skills.join(", ") || "none given"}
Interests: ${interests.join(", ") || "none given"}
Experience: ${experience || "none given"}
Respond ONLY as JSON: {"role": "<role title>", "reason": "<1-2 sentence reason>"}`;
        return res.json(await askGroqJson(prompt));
      }
      case "faq": {
        const { question } = b;
        if (!question) return res.status(400).json({ message: "Question is required" });
        return res.json({ reply: await askGroq(`You are an FAQ assistant for ${ORG}. Answer clearly and concisely (max 4 sentences): ${question}`) });
      }
      case "event-fit": {
        const { eventTitle, category = "", skills = [] } = b;
        if (!eventTitle) return res.status(400).json({ message: "Event title is required" });
        const prompt = `A volunteer is registering for the event "${eventTitle}" (category: ${category}) at ${ORG}.
Their skills: ${skills.join(", ") || "general enthusiasm"}.
Write a warm, first-person note (2-3 sentences, "I ...") that they can send to the organisers explaining how they can contribute at this event using their skills. Keep it natural and specific.`;
        return res.json({ note: await askGroq(prompt) });
      }
      case "certificate": {
        const { volunteerName, eventTitle, category = "", eventDescription = "" } = b;
        if (!volunteerName || !eventTitle) return res.status(400).json({ message: "volunteerName and eventTitle are required" });
        const prompt = `Write a formal, warm certificate citation (2-3 sentences) from ${ORG}, recognising the volunteer "${volunteerName}" for their valuable contribution to the event "${eventTitle}"${category ? ` (${category})` : ""}.${eventDescription ? ` Event context: ${eventDescription}.` : ""}
Speak about their dedication and impact specifically. Do NOT include any greeting, title, or signature \u2014 return only the citation sentences as plain text.`;
        return res.json({ citation: await askGroq(prompt) });
      }
      case "campaign-content": {
        const { topic, tone = "inspiring" } = b;
        if (!topic) return res.status(400).json({ message: "Topic is required" });
        const prompt = `Write ${tone} social-media campaign content for ${ORG} about "${topic}".
Include a punchy headline, a 2-3 sentence body, a call to action, and 5 relevant hashtags.`;
        return res.json({ content: await askGroq(prompt) });
      }
      case "email": {
        const { purpose, audience = "volunteers" } = b;
        if (!purpose) return res.status(400).json({ message: "Purpose is required" });
        const prompt = `Write a professional, warm email from ${ORG} to ${audience}.
Purpose: ${purpose}
Include a subject line, greeting, body and sign-off as "Team NayePankh".`;
        return res.json({ content: await askGroq(prompt) });
      }
      case "event-description": {
        const { eventName, category = "General" } = b;
        if (!eventName) return res.status(400).json({ message: "Event name is required" });
        const prompt = `For ${ORG}, generate details for an event named "${eventName}" (category: ${category}).
Respond ONLY as JSON:
{"description": "<2-3 sentence description>", "objectives": "<key objectives>", "requirements": "<what volunteers should bring or know>"}`;
        return res.json(await askGroqJson(prompt));
      }
      default:
        return res.status(404).json({ message: "Unknown AI action" });
    }
  } catch (e) {
    return res.status(e.status || 500).json({ message: e.message || "AI error" });
  }
}
