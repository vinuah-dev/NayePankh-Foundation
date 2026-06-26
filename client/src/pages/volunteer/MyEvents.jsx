import { useEffect, useState } from "react";
import { Calendar, MapPin } from "lucide-react";
import { volunteerApi } from "../../services/index.js";
import Loader from "../../components/Loader.jsx";

export default function MyEvents() {
  const [regs, setRegs] = useState(null);
  useEffect(() => { volunteerApi.myEvents().then((r) => setRegs(r.registrations)).catch(() => setRegs([])); }, []);
  if (!regs) return <Loader />;

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-extrabold">My events</h1>
      {regs.length === 0 ? (
        <div className="card text-center text-ink-mute dark:text-paper/60">You haven't registered for any events yet.</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {regs.map((r) => (
            <div key={r._id} className="card">
              <div className="flex items-center justify-between">
                <span className="eyebrow">{r.event?.category}</span>
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${r.status === "attended" ? "bg-plume-50 text-plume-600" : "bg-marigold-400/10 text-marigold-600"}`}>{r.status}</span>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold">{r.event?.title}</h3>
              <div className="mt-3 space-y-1 text-xs text-ink-mute dark:text-paper/60">
                <p className="flex items-center gap-2"><Calendar size={14} /> {r.event && new Date(r.event.date).toLocaleDateString("en-IN", { dateStyle: "medium" })}</p>
                <p className="flex items-center gap-2"><MapPin size={14} /> {r.event?.location}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
