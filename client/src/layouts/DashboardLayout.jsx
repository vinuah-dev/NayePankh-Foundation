import { useState } from "react";
import { NavLink, Outlet, Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, User, Calendar, CalendarPlus, Award, Heart, Users, Megaphone, BarChart3, Sparkles, LogOut, Menu, Home,
} from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";
import Wings from "../components/Wings.jsx";

const volunteerNav = [
  { to: "/volunteer", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/volunteer/browse", label: "Find Events", icon: CalendarPlus },
  { to: "/volunteer/profile", label: "My Profile", icon: User },
  { to: "/volunteer/events", label: "My Events", icon: Calendar },
  { to: "/volunteer/certificates", label: "Certificates", icon: Award },
  { to: "/volunteer/donations", label: "Donations", icon: Heart },
];

const adminNav = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/admin/volunteers", label: "Volunteers", icon: Users },
  { to: "/admin/events", label: "Events", icon: Calendar },
  { to: "/admin/campaigns", label: "Campaigns", icon: Megaphone },
  { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/admin/ai-tools", label: "AI Tools", icon: Sparkles },
];

export default function DashboardLayout({ role }) {
  const nav = role === "admin" ? adminNav : volunteerNav;
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => { await logout(); navigate("/"); };

  const Sidebar = (
    <aside className="flex h-full w-64 flex-col border-r border-black/5 bg-white p-5 dark:border-white/10 dark:bg-ink-soft">
      <Link to="/" className="mb-8 flex items-center gap-2">
        <span className="text-plume-600 dark:text-plume-400"><Wings size={26} /></span>
        <span className="font-display text-lg font-extrabold">NayePankh</span>
      </Link>
      <nav className="flex-1 space-y-1">
        {nav.map((n) => (
          <NavLink key={n.to} to={n.to} end={n.end} onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                isActive ? "bg-plume-600 text-white shadow-lift" : "text-ink-mute hover:bg-plume-50 dark:text-paper/70 dark:hover:bg-white/5"
              }`}>
            <n.icon size={18} /> {n.label}
          </NavLink>
        ))}
      </nav>
      <div className="space-y-1 border-t border-black/5 pt-3 dark:border-white/10">
        <Link to="/" className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm text-ink-mute hover:bg-plume-50 dark:text-paper/70 dark:hover:bg-white/5">
          <Home size={18} /> Back to site
        </Link>
        <button onClick={handleLogout} className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10">
          <LogOut size={18} /> Logout
        </button>
      </div>
    </aside>
  );

  return (
    <div className="flex min-h-screen bg-paper dark:bg-ink">
      <div className="hidden md:block">{Sidebar}</div>
      {open && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="h-full">{Sidebar}</div>
          <div className="flex-1 bg-black/40" onClick={() => setOpen(false)} />
        </div>
      )}
      <div className="flex flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-black/5 px-5 dark:border-white/10">
          <button className="md:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
          <p className="font-display font-bold capitalize">{role} Dashboard</p>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <span className="hidden text-sm text-ink-mute sm:block dark:text-paper/70">Hi, {user?.name?.split(" ")[0]}</span>
            <div className="grid h-9 w-9 place-items-center rounded-full bg-plume-600 text-sm font-bold text-white">
              {user?.name?.[0]?.toUpperCase()}
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-5 sm:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
