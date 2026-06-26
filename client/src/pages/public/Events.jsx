import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Calendar, MapPin, Users } from "lucide-react";
import { eventApi } from "../../services/index.js";
import { isEventActive } from "../../utils/eventStatus.js";
import { useAuth } from "../../context/AuthContext.jsx";
import SectionHeading from "../../components/SectionHeading.jsx";
import Loader from "../../components/Loader.jsx";

export default function Events() {
  const { user } = useAuth();
  const [events, setEvents] = useState(null);

  const load = () => eventApi.list().then((r) => setEvents(r.events.filter(isEventActive))).catch(() => setEvents([]));
  useEffect(() => { load(); }, []);

  const register = async (id) => {
    if (!user) return toast.error("Please login as a volunteer to register");
    try {
      await eventApi.register(id);
      toast.success("Registered! See you there 🌱");
      load();
    } catch (e) { toast.error(e.message); }
  };

  if (!events) return <Loader />;

  return (
    <div className="container-x py-16">
      <SectionHeading eyebrow="Get involved" title="Events & volunteer drives" center
        subtitle="Find an opportunity that matches your skills and join in." />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {events.length === 0 && <p className="col-span-full text-center text-ink-mute">No upcoming events right now.</p>}
        {events.map((e) => (
          <div key={e._id} className="card flex flex-col">
            <span className="eyebrow">{e.category}</span>
            <h3 className="mt-2 font-display text-xl font-bold">{e.title}</h3>
            <p className="mt-2 flex-1 text-sm text-ink-mute dark:text-paper/70">{e.description}</p>
            <div className="mt-4 space-y-1.5 text-xs text-ink-mute dark:text-paper/60">
              <p className="flex items-center gap-2"><Calendar size={14} /> {new Date(e.date).toLocaleDateString("en-IN", { dateStyle: "medium" })}</p>
              <p className="flex items-center gap-2"><MapPin size={14} /> {e.location}</p>
              <p className="flex items-center gap-2"><Users size={14} /> {e.registeredVolunteers?.length || 0}/{e.capacity} registered</p>
            </div>
            <button onClick={() => register(e._id)} className="btn-primary mt-5">Register</button>
          </div>
        ))}
      </div>
    </div>
  );
}
