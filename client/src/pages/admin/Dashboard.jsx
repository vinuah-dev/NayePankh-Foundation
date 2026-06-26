import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Users, UserCheck, Calendar, Megaphone, Clock, ArrowRight } from "lucide-react";
import { analyticsApi } from "../../services/index.js";
import StatCard from "../../components/StatCard.jsx";
import Loader from "../../components/Loader.jsx";

const quickLinks = [
  { to: "/admin/volunteers", label: "Manage volunteers", icon: Users },
  { to: "/admin/events", label: "Create an event", icon: Calendar },
  { to: "/admin/ai-tools", label: "Generate content with AI", icon: Megaphone },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  useEffect(() => { analyticsApi.overview().then((r) => setStats(r.stats)).catch(() => setStats({})); }, []);
  if (!stats) return <Loader />;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-extrabold">Overview</h1>
        <p className="mt-1 text-ink-mute dark:text-paper/60">A snapshot of NayePankh's impact today.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard icon={Users} label="Total volunteers" value={stats.totalVolunteers ?? 0} />
        <StatCard icon={UserCheck} label="Active volunteers" value={stats.activeVolunteers ?? 0} accent="marigold" />
        <StatCard icon={Calendar} label="Events" value={stats.totalEvents ?? 0} />
        <StatCard icon={Megaphone} label="Campaigns" value={stats.totalCampaigns ?? 0} accent="marigold" />
        <StatCard icon={Clock} label="Volunteer hours" value={stats.totalHours ?? 0} />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {quickLinks.map((q) => (
          <Link key={q.to} to={q.to} className="card group flex items-center justify-between transition hover:shadow-lift">
            <span className="flex items-center gap-3 font-medium">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-plume-50 text-plume-600 dark:bg-white/5"><q.icon size={18} /></span>
              {q.label}
            </span>
            <ArrowRight size={18} className="text-ink-mute transition group-hover:translate-x-1 group-hover:text-plume-600" />
          </Link>
        ))}
      </div>
    </div>
  );
}
