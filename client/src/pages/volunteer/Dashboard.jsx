import { useEffect, useState } from "react";
import { Clock, Calendar, Award, TrendingUp } from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
} from "recharts";
import { volunteerApi } from "../../services/index.js";
import { useAuth } from "../../context/AuthContext.jsx";
import StatCard from "../../components/StatCard.jsx";
import Loader from "../../components/Loader.jsx";

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

// Build a month-wise participation series from the volunteer's registrations.
const buildSeries = (regs) => {
  const buckets = {};
  regs.forEach((r) => {
    const raw = r.event?.date;
    if (!raw) return;
    const d = new Date(raw);
    if (isNaN(d)) return;
    const key = `${MONTHS[d.getMonth()]} ${String(d.getFullYear()).slice(2)}`;
    buckets[key] = (buckets[key] || 0) + 1;
  });
  // keep chronological order
  return Object.entries(buckets)
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => new Date("01 " + a.label) - new Date("01 " + b.label));
};

export default function VolunteerDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [series, setSeries] = useState([]);
  const [joined, setJoined] = useState(0);

  useEffect(() => {
    volunteerApi.profile().then((r) => setData(r.user)).catch(() => setData({}));
    volunteerApi.myEvents().then((r) => {
      setJoined(r.registrations.length);
      setSeries(buildSeries(r.registrations));
    }).catch(() => {});
  }, []);

  if (!data) return <Loader />;

  const statusColor = {
    approved: "text-plume-600 bg-plume-50",
    pending: "text-marigold-600 bg-marigold-400/10",
    rejected: "text-red-500 bg-red-50",
  }[data.status] || "";

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-extrabold">Hi {user?.name?.split(" ")[0]} 👋</h1>
        <p className="mt-1 text-ink-mute dark:text-paper/60">Here's your volunteering at a glance.</p>
        <span className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${statusColor}`}>Account: {data.status}</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Clock} label="Volunteer hours" value={data.volunteerHours || 0} />
        <StatCard icon={Calendar} label="Events joined" value={joined} accent="marigold" />
        <StatCard icon={Award} label="Badges earned" value={data.badges?.length || 0} />
        <StatCard icon={TrendingUp} label="Skills listed" value={data.skills?.length || 0} accent="marigold" />
      </div>

      {/* Participation over time */}
      <div className="card">
        <h3 className="mb-1 font-display text-lg font-bold">My participation over time</h3>
        <p className="mb-4 text-sm text-ink-mute dark:text-paper/60">Date-wise events you registered for.</p>
        {series.length === 0 ? (
          <div className="grid h-48 place-items-center text-sm text-ink-mute dark:text-paper/50">
            Register for events and your activity graph will appear here.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={series}>
              <defs>
                <linearGradient id="plumeFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0f9d6b" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#0f9d6b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#0f9d6b22" />
              <XAxis dataKey="label" fontSize={12} />
              <YAxis allowDecimals={false} fontSize={12} />
              <Tooltip />
              <Area type="monotone" dataKey="count" name="Events" stroke="#0f9d6b" strokeWidth={3} fill="url(#plumeFill)" />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h3 className="mb-4 font-display text-lg font-bold">Your badges</h3>
          {data.badges?.length ? (
            <div className="flex flex-wrap gap-2">
              {data.badges.map((b) => <span key={b} className="rounded-full bg-gradient-to-r from-plume-500 to-marigold-400 px-3 py-1.5 text-sm font-semibold text-white">🏅 {b}</span>)}
            </div>
          ) : <p className="text-sm text-ink-mute dark:text-paper/60">Join events to start earning badges!</p>}
        </div>

        <div className="card">
          <h3 className="mb-4 font-display text-lg font-bold">Recent activity</h3>
          <ul className="space-y-3">
            {(data.activity || []).slice(-6).reverse().map((a, i) => (
              <li key={i} className="flex items-center justify-between text-sm">
                <span className="text-ink-mute dark:text-paper/70">{a.action}</span>
                <span className="text-xs text-ink-mute dark:text-paper/50">{a.date ? new Date(a.date).toLocaleDateString("en-IN") : ""}</span>
              </li>
            ))}
            {!data.activity?.length && <p className="text-sm text-ink-mute dark:text-paper/60">No activity yet.</p>}
          </ul>
        </div>
      </div>
    </div>
  );
}
