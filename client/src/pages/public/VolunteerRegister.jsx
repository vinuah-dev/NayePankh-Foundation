import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Sparkles, Check } from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";
import { aiApi } from "../../services/index.js";
import SectionHeading from "../../components/SectionHeading.jsx";
import GoogleButton from "../../components/GoogleButton.jsx";
import SkillsPicker from "../../components/SkillsPicker.jsx";
import LocationPicker from "../../components/LocationPicker.jsx";

const SKILLS = ["Teaching", "Communication", "Design", "Social Media", "Python", "Data", "Event Management", "Fundraising", "Photography", "Counselling"];
const INTERESTS = ["Education", "Awareness", "Environment", "Community", "Youth Empowerment", "Health"];

export default function VolunteerRegister() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "", state: "", city: "", experience: "" });
  const [skills, setSkills] = useState([]);
  const [interests, setInterests] = useState([]);
  const [recommendation, setRecommendation] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const recommend = async () => {
    if (skills.length === 0 && interests.length === 0) return toast.error("Pick a few skills or interests first");
    setAiLoading(true);
    try {
      const res = await aiApi.recommendRole({ skills, interests, experience: form.experience });
      setRecommendation(res);
    } catch (e) { toast.error(e.message); } finally { setAiLoading(false); }
  };

  const submit = async () => {
    if (!form.name || !form.email || !form.password) return toast.error("Name, email and password are required");
    setSubmitting(true);
    try {
      await register({ ...form, skills, interests });
      toast.success("Welcome aboard! Your account is pending approval.");
      navigate("/volunteer");
    } catch (e) { toast.error(e.message); } finally { setSubmitting(false); }
  };

  return (
    <div className="container-x py-16">
      <SectionHeading eyebrow="Join the flock" title="Volunteer registration" center
        subtitle="Tell us about yourself — our AI will even suggest the perfect role for you." />

      <div className="mx-auto mb-6 max-w-sm"><GoogleButton label="Sign up with Google" /></div>
      <p className="mx-auto mb-8 max-w-sm text-center text-xs text-ink-mute dark:text-paper/50">— or register with email —</p>

      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        <div className="card">
          <h3 className="mb-4 font-display text-lg font-bold">Your details</h3>
          <div className="grid gap-4">
            <div><label className="label">Full name</label><input className="input" value={form.name} onChange={set("name")} /></div>
            <div><label className="label">Email</label><input className="input" type="email" value={form.email} onChange={set("email")} /></div>
            <div><label className="label">Password</label><input className="input" type="password" value={form.password} onChange={set("password")} /></div>
            <div><label className="label">Phone</label><input className="input" value={form.phone} onChange={set("phone")} /></div>
            <LocationPicker state={form.state} city={form.city} onChange={({ state, city }) => setForm({ ...form, state, city })} />
            <div><label className="label">Experience (optional)</label><textarea className="input min-h-20" value={form.experience} onChange={set("experience")} placeholder="Any prior volunteering or relevant background…" /></div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card">
            <SkillsPicker value={skills} onChange={setSkills} presets={SKILLS} label="Skills" />
            <div className="mt-5">
              <SkillsPicker value={interests} onChange={setInterests} presets={INTERESTS} accent="marigold" label="Areas of interest" />
            </div>
          </div>

          <div className="card border-plume-600/30 bg-plume-50/50 dark:bg-white/5">
            <button onClick={recommend} disabled={aiLoading} className="btn-ghost w-full">
              <Sparkles size={16} /> {aiLoading ? "Thinking…" : "Suggest my role with AI"}
            </button>
            {recommendation && (
              <div className="mt-4 rounded-xl bg-white p-4 dark:bg-white/5">
                <p className="eyebrow">Recommended role</p>
                <p className="font-display text-lg font-bold text-plume-700 dark:text-plume-300">{recommendation.role}</p>
                <p className="mt-1 text-sm text-ink-mute dark:text-paper/70">{recommendation.reason}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-4xl">
        <button onClick={submit} disabled={submitting} className="btn-primary w-full md:w-auto">
          <Check size={16} /> {submitting ? "Creating account…" : "Complete registration"}
        </button>
      </div>
    </div>
  );
}
