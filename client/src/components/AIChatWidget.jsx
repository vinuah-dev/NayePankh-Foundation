import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import { aiApi } from "../services/index.js";

// Floating AI Volunteer Assistant (Gemini-powered via the backend).
export default function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Namaste! I'm NayePankh's AI assistant. Ask me about volunteering, events or donations 🌱" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, open]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    const next = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await aiApi.assistant({ message: text, history: messages.slice(-6) });
      setMessages([...next, { role: "assistant", content: res.reply }]);
    } catch (e) {
      setMessages([...next, { role: "assistant", content: e.message }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button onClick={() => setOpen((o) => !o)} aria-label="Open AI assistant"
        className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-plume-600 text-white shadow-lift transition hover:scale-105">
        {open ? <X /> : <MessageCircle />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-50 flex h-[28rem] w-[22rem] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl dark:border-white/10 dark:bg-ink-soft">
          <div className="flex items-center gap-2 bg-plume-600 px-4 py-3 text-white">
            <Sparkles size={18} />
            <div>
              <p className="text-sm font-bold">AI Volunteer Assistant</p>
              <p className="text-[11px] opacity-80">Powered by Gemini</p>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm ${
                  m.role === "user" ? "bg-plume-600 text-white" : "bg-plume-50 text-ink dark:bg-white/10 dark:text-paper"
                }`}>{m.content}</div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl bg-plume-50 px-3.5 py-2 text-sm dark:bg-white/10"><span className="animate-pulse">typing…</span></div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="flex items-center gap-2 border-t border-black/5 p-3 dark:border-white/10">
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Type your question…" className="input" />
            <button onClick={send} disabled={loading} className="btn-primary px-3"><Send size={16} /></button>
          </div>
        </div>
      )}
    </>
  );
}
