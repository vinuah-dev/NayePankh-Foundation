import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext.jsx";
import Wings from "../../components/Wings.jsx";
import GoogleButton from "../../components/GoogleButton.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!form.email || !form.password) return toast.error("Enter email and password");
    setLoading(true);
    try {
      const user = await login(form);
      toast.success(`Welcome back, ${user.name?.split(" ")[0] || ""}!`);
      const dest = location.state?.from?.pathname || (user.role === "admin" ? "/admin" : "/volunteer");
      navigate(dest, { replace: true });
    } catch (e) { toast.error(e.message); } finally { setLoading(false); }
  };

  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <div className="hidden flex-col justify-between bg-plume-600 p-12 text-white md:flex">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-extrabold"><Wings size={30} /> NayePankh</Link>
        <div>
          <Wings size={120} className="mb-6 opacity-90 animate-floaty" />
          <h2 className="font-display text-3xl font-extrabold">Welcome back to the flock.</h2>
          <p className="mt-3 max-w-sm text-white/80">Log in to manage your volunteering, track hours and access AI tools.</p>
        </div>
        <p className="text-sm text-white/60">© {new Date().getFullYear()} NayePankh Foundation</p>
      </div>

      <div className="grid place-items-center p-8">
        <div className="w-full max-w-sm">
          <h1 className="font-display text-2xl font-extrabold">Sign in</h1>
          <p className="mt-1 text-sm text-ink-mute dark:text-paper/60">Volunteer or admin account</p>
          <div className="mt-6"><GoogleButton /></div>
          <p className="my-4 text-center text-xs text-ink-mute dark:text-paper/50">— or with email —</p>
          <div className="grid gap-4">
            <div><label className="label">Email</label><input className="input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} onKeyDown={(e) => e.key === "Enter" && submit()} /></div>
            <div><label className="label">Password</label><input className="input" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} onKeyDown={(e) => e.key === "Enter" && submit()} /></div>
            <button onClick={submit} disabled={loading} className="btn-primary">{loading ? "Signing in…" : "Sign in"}</button>
          </div>
          <p className="mt-5 text-sm text-ink-mute dark:text-paper/60">New here? <Link to="/register" className="font-semibold text-plume-600">Register as volunteer</Link></p>
          <p className="mt-2 text-xs text-ink-mute dark:text-paper/50">Demo admin (after seeding): admin@nayepankh.org / admin123</p>
        </div>
      </div>
    </div>
  );
}
