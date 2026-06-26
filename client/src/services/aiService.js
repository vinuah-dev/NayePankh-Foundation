// Calls the AI backend (Express). The AI key lives there, never in the browser.
// Admin-only endpoints send the user's Firebase ID token.
import { auth } from "../firebase/config.js";

const BASE = import.meta.env.VITE_AI_API_URL || "http://localhost:5000";

const callAI = async (path, body) => {
  const headers = { "Content-Type": "application/json" };
  if (auth.currentUser) {
    const token = await auth.currentUser.getIdToken();
    headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch(`${BASE}/api/ai/${path}`, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "AI request failed");
  return data;
};

export const aiApi = {
  assistant: (data) => callAI("assistant", data),
  recommendRole: (data) => callAI("recommend-role", data),
  faq: (data) => callAI("faq", data),
  eventFit: (data) => callAI("event-fit", data),          // volunteer: contribution note
  campaignContent: (data) => callAI("campaign-content", data),
  email: (data) => callAI("email", data),
  eventDescription: (data) => callAI("event-description", data),
};
