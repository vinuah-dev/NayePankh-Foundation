import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext.jsx";
import Wings from "../../components/Wings.jsx";
import GoogleButton from "../../components/GoogleButton.jsx";

export default function Signup() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!form.name || !form.email || !form.password) return toast.error("All fields are required");
    setLoading(true);
    try {
      await register(form);
      toast.success("Account created!");
      navigate("/volunteer");
    } catch (e) { toast.error(e.message); } finally { setLoading(false); }
  };

  return (
    <div className="grid min-h-screen place-items-center p-8">
      <div className="w-full max-w-sm">
        <Link to="/" className="mb-6 flex items-center gap-2 font-display text-xl font-extrabold text-plume-600"><Wings size={28} /> NayePankh</Link>
        <h1 className="font-display text-2xl font-extrabold">Create account</h1>
        <div className="mt-6"><GoogleButton label="Sign up with Google" /></div>
        <p className="my-4 text-center text-xs text-ink-mute dark:text-paper/50">— or with email —</p>
        <div className="grid gap-4">
          <div><label className="label">Name</label><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div><label className="label">Email</label><input className="input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          <div><label className="label">Password</label><input className="input" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
          <button onClick={submit} disabled={loading} className="btn-primary">{loading ? "Creating…" : "Create account"}</button>
        </div>
        <p className="mt-5 text-sm text-ink-mute dark:text-paper/60">Already have an account? <Link to="/login" className="font-semibold text-plume-600">Sign in</Link></p>
      </div>
    </div>
  );
}
