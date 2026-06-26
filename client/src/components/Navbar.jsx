import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, LogOut, LayoutDashboard } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import Wings from "./Wings.jsx";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/events", label: "Events" },
  { to: "/campaigns", label: "Campaigns" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const dashPath = user?.role === "admin" ? "/admin" : "/volunteer";

  const handleLogout = async () => { await logout(); navigate("/"); };

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-paper/80 backdrop-blur dark:border-white/10 dark:bg-ink/80">
      <nav className="container-x flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-plume-600 dark:text-plume-400"><Wings size={28} /></span>
          <span className="font-display text-lg font-extrabold">Naye<span className="text-plume-600">Pankh</span></span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive ? "bg-plume-50 text-plume-700 dark:bg-white/10 dark:text-plume-300" : "text-ink-mute hover:text-plume-600 dark:text-paper/70"
                }`}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          {user ? (
            <>
              <Link to={dashPath} className="btn-ghost"><LayoutDashboard size={16} /> Dashboard</Link>
              <button onClick={handleLogout} className="btn-primary"><LogOut size={16} /> Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost">Login</Link>
              <Link to="/register" className="btn-primary">Join us</Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-black/5 bg-paper px-5 py-4 md:hidden dark:border-white/10 dark:bg-ink">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink-mute dark:text-paper/80">{l.label}</NavLink>
          ))}
          <div className="mt-3 flex gap-2">
            {user ? (
              <>
                <Link to={dashPath} onClick={() => setOpen(false)} className="btn-ghost flex-1">Dashboard</Link>
                <button onClick={() => { setOpen(false); handleLogout(); }} className="btn-primary flex-1">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="btn-ghost flex-1">Login</Link>
                <Link to="/register" onClick={() => setOpen(false)} className="btn-primary flex-1">Join us</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
