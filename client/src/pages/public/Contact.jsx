import { useState } from "react";
import toast from "react-hot-toast";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { contactApi } from "../../services/index.js";
import SectionHeading from "../../components/SectionHeading.jsx";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async () => {
    if (!form.name || !form.email || !form.message) return toast.error("Name, email and message are required");
    setSending(true);
    try {
      const res = await contactApi.send(form);
      toast.success(res.message);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (e) { toast.error(e.message); } finally { setSending(false); }
  };

  return (
    <div className="container-x py-16">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Say hello" title="Get in touch"
            subtitle="Questions about volunteering, partnerships or donations? We'd love to hear from you." />
          <div className="space-y-4">
            {[{ icon: Mail, label: "hello@nayepankh.org" }, { icon: Phone, label: "+91 90000 00000" }, { icon: MapPin, label: "Nagpur, Maharashtra, India" }].map((c) => (
              <div key={c.label} className="flex items-center gap-3 text-ink-mute dark:text-paper/70">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-plume-50 text-plume-600 dark:bg-white/5"><c.icon size={18} /></span>
                {c.label}
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="grid gap-4">
            <div><label className="label">Name</label><input className="input" value={form.name} onChange={set("name")} placeholder="Your name" /></div>
            <div><label className="label">Email</label><input className="input" type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" /></div>
            <div><label className="label">Subject</label><input className="input" value={form.subject} onChange={set("subject")} placeholder="How can we help?" /></div>
            <div><label className="label">Message</label><textarea className="input min-h-28" value={form.message} onChange={set("message")} placeholder="Write your message…" /></div>
            <button onClick={submit} disabled={sending} className="btn-primary">{sending ? "Sending…" : <>Send message <Send size={16} /></>}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
