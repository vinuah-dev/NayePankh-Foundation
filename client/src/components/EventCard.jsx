import { Calendar, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";

export default function EventCard({ event }) {
  const date = new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  return (
    <div className="card group transition hover:-translate-y-1 hover:shadow-lift">
      <span className="eyebrow">{event.category}</span>
      <h3 className="mt-2 font-display text-xl font-bold group-hover:text-plume-600">{event.title}</h3>
      <p className="mt-2 line-clamp-2 text-sm text-ink-mute dark:text-paper/70">{event.description}</p>
      <div className="mt-4 flex flex-wrap gap-4 text-xs text-ink-mute dark:text-paper/60">
        <span className="flex items-center gap-1.5"><Calendar size={14} /> {date}</span>
        <span className="flex items-center gap-1.5"><MapPin size={14} /> {event.location}</span>
        <span className="flex items-center gap-1.5"><Users size={14} /> {event.registeredVolunteers?.length || 0}/{event.capacity}</span>
      </div>
      <Link to="/events" className="btn-ghost mt-5 w-full">View details</Link>
    </div>
  );
}
