import { useState } from "react";
import toast from "react-hot-toast";
import { Sparkles, Megaphone, Mail, HelpCircle, Copy } from "lucide-react";
import { aiApi } from "../../services/index.js";

const TABS = [
  { id: "campaign", label: "Campaign Content", icon: Megaphone },
  { id: "email", label: "Email Writer", icon: Mail },
  { id: "faq", label: "FAQ Assistant", icon: HelpCircle },
];

export default function AITools() {
  const [tab, setTab] = useState("campaign");
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");

  // campaign
  const [c, setC] = useState({ topic: "", tone: "inspiring" });
  // email
  const [e, setE] = useState({ purpose: "", audience: "volunteers" });
  // faq
  const [q, setQ] = useState("");

  const run = async () => {
    setLoading(true); setOutput("");
    try {
      let res;
      if (tab === "campaign") {
        if (!c.topic) throw new Error("Enter a campaign topic");
        res = await aiApi.campaignContent(c);
        setOutput(res.content);
      } else if (tab === "email") {
        if (!e.purpose) throw new Error("Describe the email purpose");
        res = await aiApi.email(e);
        setOutput(res.content);
      } else {
        if (!q) throw new Error("Enter a question");
        res = await aiApi.faq({ question: q });
        setOutput(res.reply);
      }
    } catch (err) { toast.error(err.message); } finally { setLoading(false); }
  };

  const copy = () => { navigator.clipboard.writeText(output); toast.success("Copied!"); };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold">AI Tools</h1>
        <p className="mt-1 text-ink-mute dark:text-paper/60">Generate content in seconds with Gemini.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button key={t.id} onClick={() => { setTab(t.id); setOutput(""); }}
            className={`btn ${tab === t.id ? "btn-primary" : "btn-ghost"}`}><t.icon size={16} /> {t.label}</button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card">
          {tab === "campaign" && (
            <div className="grid gap-4">
              <div><label className="label">Campaign topic</label><input className="input" value={c.topic} onChange={(ev) => setC({ ...c, topic: ev.target.value })} placeholder="e.g. Winter blanket drive" /></div>
              <div><label className="label">Tone</label>
                <select className="input" value={c.tone} onChange={(ev) => setC({ ...c, tone: ev.target.value })}>
                  <option value="inspiring">Inspiring</option><option value="urgent">Urgent</option><option value="warm">Warm</option><option value="formal">Formal</option>
                </select>
              </div>
            </div>
          )}
          {tab === "email" && (
            <div className="grid gap-4">
              <div><label className="label">Email purpose</label><textarea className="input min-h-24" value={e.purpose} onChange={(ev) => setE({ ...e, purpose: ev.target.value })} placeholder="e.g. Thank volunteers for the tree plantation drive" /></div>
              <div><label className="label">Audience</label>
                <select className="input" value={e.audience} onChange={(ev) => setE({ ...e, audience: ev.target.value })}>
                  <option value="volunteers">Volunteers</option><option value="donors">Donors</option><option value="partners">Partners</option>
                </select>
              </div>
            </div>
          )}
          {tab === "faq" && (
            <div><label className="label">Question</label><textarea className="input min-h-24" value={q} onChange={(ev) => setQ(ev.target.value)} placeholder="e.g. How do I become a volunteer?" /></div>
          )}
          <button onClick={run} disabled={loading} className="btn-primary mt-4 w-full"><Sparkles size={16} /> {loading ? "Generating…" : "Generate"}</button>
        </div>

        <div className="card relative min-h-48">
          {output ? (
            <>
              <button onClick={copy} className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-lg bg-plume-50 text-plume-600 hover:bg-plume-100"><Copy size={15} /></button>
              <p className="whitespace-pre-wrap text-sm text-ink dark:text-paper/90">{output}</p>
            </>
          ) : (
            <div className="grid h-full place-items-center text-center text-ink-mute dark:text-paper/50">
              <div><Sparkles size={28} className="mx-auto mb-2 text-plume-500" /><p className="text-sm">Output will appear here</p></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
