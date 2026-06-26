import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Calendar, MapPin, Users, Sparkles, X, Check } from "lucide-react";
import { eventApi, volunteerApi, aiApi } from "../../services/index.js";
import { useAuth } from "../../context/AuthContext.jsx";
import Loader from "../../components/Loader.jsx";

export default function BrowseEvents() {
  const { user } = useAuth();
  const [events, setEvents] = useState(null);
  const [myIds, setMyIds] = useState([]);       // event ids already registered
  const [active, setActive] = useState(null);   // event open in modal
  const [note, setNote] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    const [e, mine] = await Promise.all([eventApi.list(), volunteerApi.myEvents()]);
    setEvents(e.events);
    setMyIds(mine.registrations.map((r) => r.event?._id).filter(Boolean));
  };
  useEffect(() => { load(); }, []);

  const openModal = (ev) => { setActive(ev); setNote(""); };

  const aiFill = async () => {
    setAiLoading(true);
    try {
      const res = await aiApi.eventFit({
        eventTitle: active.title,
        category: active.category,
        skills: user?.skills || [],
      });
      setNote(res.note);
    } catch (e) { toast.error(e.message); } finally { setAiLoading(false); }
  };

  const confirm = async () => {
    setSubmitting(true);
    try {
      await eventApi.register(active._id, note);
      toast.success("Registered! See you there 🌱");
      setActive(null);
      load();
    } catch (e) { toast.error(e.message); } finally { setSubmitting(false); }
  };

  if (!events) return <Loader />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold">Browse & register for events</h1>
        <p className="mt-1 text-ink-mute dark:text-paper/60">Apni skills ke hisaab se event chuno — AI tumhara note bhi likh dega.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {events.map((e) => {
          const registered = myIds.includes(e._id);
          const full = (e.registeredVolunteers?.length || 0) >= e.capacity;
          return (
            <div key={e._id} className="card flex flex-col">
              <span className="eyebrow">{e.category}</span>
              <h3 className="mt-2 font-display text-lg font-bold">{e.title}</h3>
              <p className="mt-2 flex-1 line-clamp-3 text-sm text-ink-mute dark:text-paper/70">{e.description}</p>
              <div className="mt-3 space-y-1.5 text-xs text-ink-mute dark:text-paper/60">
                <p className="flex items-center gap-2"><Calendar size={14} /> {new Date(e.date).toLocaleDateString("en-IN", { dateStyle: "medium" })}</p>
                <p className="flex items-center gap-2"><MapPin size={14} /> {e.location}</p>
                <p className="flex items-center gap-2"><Users size={14} /> {e.registeredVolunteers?.length || 0}/{e.capacity}</p>
              </div>
              <button disabled={registered || full} onClick={() => openModal(e)}
                className={`mt-4 ${registered || full ? "btn bg-plume-50 text-plume-600 dark:bg-white/5" : "btn-primary"}`}>
                {registered ? "✓ Registered" : full ? "Full" : "Register"}
              </button>
            </div>
          );
        })}
        {events.length === 0 && <p className="col-span-full text-ink-mute">No events available right now.</p>}
      </div>

      {active && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" onClick={() => setActive(null)}>
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 dark:bg-ink-soft" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">Register: {active.title}</h3>
              <button onClick={() => setActive(null)}><X /></button>
            </div>

            <p className="mb-4 text-sm text-ink-mute dark:text-paper/70">{active.description}</p>

            <label className="label">Your note to organizers</label>
            <textarea className="input min-h-28" value={note} onChange={(e) => setNote(e.target.value)}
              placeholder="Aap is event me kaise contribute karoge…" />
            <button onClick={aiFill} disabled={aiLoading} className="btn-ghost mt-2 w-full">
              <Sparkles size={16} /> {aiLoading ? "Likh raha hoon…" : "AI se mera note bharo (skills ke hisaab se)"}
            </button>

            <button onClick={confirm} disabled={submitting} className="btn-primary mt-4 w-full">
              <Check size={16} /> {submitting ? "Registering…" : "Confirm registration"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
