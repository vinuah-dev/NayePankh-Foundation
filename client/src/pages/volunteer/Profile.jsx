import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { volunteerApi } from "../../services/index.js";
import { useAuth } from "../../context/AuthContext.jsx";
import Loader from "../../components/Loader.jsx";
import SkillsPicker from "../../components/SkillsPicker.jsx";
import LocationPicker from "../../components/LocationPicker.jsx";

const SKILLS = ["Teaching", "Communication", "Design", "Social Media", "Python", "Data", "Event Management", "Fundraising", "Photography", "Counselling"];
const INTERESTS = ["Education", "Awareness", "Environment", "Community", "Youth Empowerment", "Health"];

export default function Profile() {
  const { refreshProfile } = useAuth();
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    volunteerApi.profile().then((r) =>
      setForm({
        name: r.user.name || "", phone: r.user.phone || "",
        state: r.user.state || "", city: r.user.city || "",
        bio: r.user.bio || "", experience: r.user.experience || "",
        skills: r.user.skills || [], interests: r.user.interests || [],
      })
    );
  }, []);

  if (!form) return <Loader />;

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const save = async () => {
    setSaving(true);
    try {
      await volunteerApi.updateProfile(form);
      await refreshProfile();
      toast.success("Profile updated");
    } catch (e) { toast.error(e.message); } finally { setSaving(false); }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="font-display text-2xl font-extrabold">My profile</h1>

      <div className="card grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="label">Name</label><input className="input" value={form.name} onChange={set("name")} /></div>
          <div><label className="label">Phone</label><input className="input" value={form.phone} onChange={set("phone")} /></div>
        </div>
        <LocationPicker state={form.state} city={form.city} onChange={({ state, city }) => setForm({ ...form, state, city })} />
        <div><label className="label">Bio</label><textarea className="input min-h-20" value={form.bio} onChange={set("bio")} /></div>
        <div><label className="label">Experience</label><textarea className="input min-h-20" value={form.experience} onChange={set("experience")} /></div>
      </div>

      <div className="card">
        <SkillsPicker value={form.skills} onChange={(skills) => setForm({ ...form, skills })} presets={SKILLS} label="Skills" />
        <div className="mt-5">
          <SkillsPicker value={form.interests} onChange={(interests) => setForm({ ...form, interests })} presets={INTERESTS} accent="marigold" label="Interests" />
        </div>
      </div>

      <button onClick={save} disabled={saving} className="btn-primary">{saving ? "Saving…" : "Save changes"}</button>
    </div>
  );
}
