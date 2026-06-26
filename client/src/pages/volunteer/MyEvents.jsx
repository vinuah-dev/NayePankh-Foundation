import { useEffect, useState } from "react";
import { Calendar, MapPin, History } from "lucide-react";
import { volunteerApi } from "../../services/index.js";
import { isEventEnded } from "../../utils/eventStatus.js";
import Loader from "../../components/Loader.jsx";

function EventTile({ r, past }) {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <span className="eyebrow">{r.event?.category}</span>
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${past ? "bg-plume-50 text-plume-600 dark:bg-white/5" : "bg-marigold-400/10 text-marigold-600"}`}>
          {past ? "Completed" : "Upcoming"}
        </span>
      </div>
      <h3 className="mt-2 font-display text-lg font-bold">{r.event?.title}</h3>
      <div className="mt-3 space-y-1 text-xs text-ink-mute dark:text-paper/60">
        <p className="flex items-center gap-2"><Calendar size={14} /> {r.event && new Date(r.event.date).toLocaleDateString("en-IN", { dateStyle: "medium" })}</p>
        <p className="flex items-center gap-2"><MapPin size={14} /> {r.event?.location}</p>
      </div>
    </div>
  );
}

export default function MyEvents() {
  const [regs, setRegs] = useState(null);
  useEffect(() => { volunteerApi.myEvents().then((r) => setRegs(r.registrations)).catch(() => setRegs([])); }, []);
  if (!regs) return <Loader />;

  const valid = regs.filter((r) => r.event);
  const upcoming = valid.filter((r) => !isEventEnded(r.event));
  const past = valid.filter((r) => isEventEnded(r.event));

  return (
    <div className="space-y-8">
      <h1 className="font-display text-2xl font-extrabold">My events</h1>

      <section>
        <h2 className="mb-3 font-display text-lg font-bold">Upcoming</h2>
        {upcoming.length === 0 ? (
          <div className="card text-center text-ink-mute dark:text-paper/60">No upcoming events. Head to <strong>Find Events</strong> to register.</div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">{upcoming.map((r) => <EventTile key={r._id} r={r} />)}</div>
        )}
      </section>

      <section>
        <h2 className="mb-3 flex items-center gap-2 font-display text-lg font-bold"><History size={18} /> History</h2>
        {past.length === 0 ? (
          <div className="card text-center text-ink-mute dark:text-paper/60">Completed events will appear here.</div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">{past.map((r) => <EventTile key={r._id} r={r} past />)}</div>
        )}
      </section>
    </div>
  );
}
