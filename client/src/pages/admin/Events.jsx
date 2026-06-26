import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Plus, Trash2, Pencil, Sparkles, X, Square, History } from "lucide-react";
import { eventApi, aiApi } from "../../services/index.js";
import { isEventEnded } from "../../utils/eventStatus.js";
import Loader from "../../components/Loader.jsx";

const blank = { title: "", description: "", category: "General", location: "", date: "", capacity: 100, objectives: "", requirements: "" };

export default function AdminEvents() {
  const [events, setEvents] = useState(null);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(blank);
  const [editId, setEditId] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);

  const load = () => eventApi.list().then((r) => setEvents(r.events));
  useEffect(() => { load(); }, []);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const openCreate = () => { setForm(blank); setEditId(null); setOpen(true); };
  const openEdit = (ev) => { setForm({ ...ev, date: ev.date?.slice(0, 10) }); setEditId(ev._id); setOpen(true); };

  const generate = async () => {
    if (!form.title) return toast.error("Enter an event name first");
    setAiLoading(true);
    try {
      const res = await aiApi.eventDescription({ eventName: form.title, category: form.category });
      setForm((f) => ({ ...f, description: res.description, objectives: res.objectives, requirements: res.requirements }));
      toast.success("Generated with AI ✨");
    } catch (e) { toast.error(e.message); } finally { setAiLoading(false); }
  };

  const save = async () => {
    if (!form.title || !form.description || !form.date) return toast.error("Title, description and date are required");
    try {
      if (editId) await eventApi.update(editId, form); else await eventApi.create(form);
      toast.success(editId ? "Event updated" : "Event created");
      setOpen(false); load();
    } catch (e) { toast.error(e.message); }
  };

  const remove = async (id) => {
    if (!confirm("Delete this event?")) return;
    try { await eventApi.remove(id); toast.success("Event deleted"); load(); } catch (e) { toast.error(e.message); }
  };

  const endEvent = async (id) => {
    if (!confirm("End this event now? It will move to history and unlock certificates for all registered volunteers.")) return;
    try { await eventApi.end(id); toast.success("Event ended — certificates unlocked 🎓"); load(); } catch (e) { toast.error(e.message); }
  };

  if (!events) return <Loader />;

  const active = events.filter((e) => !isEventEnded(e));
  const past = events.filter((e) => isEventEnded(e));

  const Card = ({ e, ended }) => (
    <div className="card">
      <div className="flex items-start justify-between">
        <span className="eyebrow">{e.category}</span>
        <div className="flex gap-1">
          {!ended && <button onClick={() => openEdit(e)} className="grid h-8 w-8 place-items-center rounded-lg bg-plume-50 text-plume-600 hover:bg-plume-100"><Pencil size={14} /></button>}
          <button onClick={() => remove(e._id)} className="grid h-8 w-8 place-items-center rounded-lg bg-red-50 text-red-500 hover:bg-red-100"><Trash2 size={14} /></button>
        </div>
      </div>
      <h3 className="mt-2 font-display text-lg font-bold">{e.title}</h3>
      <p className="mt-1 line-clamp-2 text-sm text-ink-mute dark:text-paper/70">{e.description}</p>
      <p className="mt-3 text-xs text-ink-mute dark:text-paper/50">{new Date(e.date).toLocaleDateString("en-IN")} · {e.location} · {e.registeredVolunteers?.length || 0}/{e.capacity} joined</p>
      {!ended ? (
        <button onClick={() => endEvent(e._id)} className="btn-ghost mt-4 w-full"><Square size={14} /> End event</button>
      ) : (
        <p className="mt-4 rounded-lg bg-plume-50 py-2 text-center text-xs font-semibold text-plume-600 dark:bg-white/5">Completed · certificates issued</p>
      )}
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-extrabold">Events</h1>
        <button onClick={openCreate} className="btn-primary"><Plus size={16} /> New event</button>
      </div>

      <section>
        <h2 className="mb-3 font-display text-lg font-bold">Active events</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {active.map((e) => <Card key={e._id} e={e} />)}
          {active.length === 0 && <p className="col-span-full text-ink-mute">No active events.</p>}
        </div>
      </section>

      {past.length > 0 && (
        <section>
          <h2 className="mb-3 flex items-center gap-2 font-display text-lg font-bold"><History size={18} /> Past events (history)</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {past.map((e) => <Card key={e._id} e={e} ended />)}
          </div>
        </section>
      )}

      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" onClick={() => setOpen(false)}>
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 dark:bg-ink-soft" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">{editId ? "Edit event" : "New event"}</h3>
              <button onClick={() => setOpen(false)}><X /></button>
            </div>
            <div className="grid gap-3">
              <div><label className="label">Event name</label><input className="input" value={form.title} onChange={set("title")} /></div>
              <button onClick={generate} disabled={aiLoading} className="btn-ghost w-full"><Sparkles size={16} /> {aiLoading ? "Generating…" : "Auto-fill with AI"}</button>
              <div><label className="label">Description</label><textarea className="input min-h-20" value={form.description} onChange={set("description")} /></div>
              <div><label className="label">Objectives</label><textarea className="input min-h-16" value={form.objectives} onChange={set("objectives")} /></div>
              <div><label className="label">Volunteer requirements</label><textarea className="input min-h-16" value={form.requirements} onChange={set("requirements")} /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Category</label><input className="input" value={form.category} onChange={set("category")} /></div>
                <div><label className="label">Location</label><input className="input" value={form.location} onChange={set("location")} /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Date</label><input className="input" type="date" value={form.date} onChange={set("date")} /></div>
                <div><label className="label">Capacity</label><input className="input" type="number" value={form.capacity} onChange={set("capacity")} /></div>
              </div>
              <button onClick={save} className="btn-primary mt-2">{editId ? "Update event" : "Create event"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
