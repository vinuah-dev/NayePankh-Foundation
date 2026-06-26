import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Plus, Trash2, Pencil, X } from "lucide-react";
import { campaignApi } from "../../services/index.js";
import Loader from "../../components/Loader.jsx";
import CampaignCard from "../../components/CampaignCard.jsx";

const blank = { title: "", description: "", category: "Awareness", goalAmount: 0, raisedAmount: 0, participants: 0, isActive: true };

export default function AdminCampaigns() {
  const [campaigns, setCampaigns] = useState(null);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(blank);
  const [editId, setEditId] = useState(null);

  const load = () => campaignApi.list().then((r) => setCampaigns(r.campaigns));
  useEffect(() => { load(); }, []);

  const set = (k) => (e) => {
    const v = ["goalAmount", "raisedAmount", "participants"].includes(k) ? Number(e.target.value) : e.target.value;
    setForm({ ...form, [k]: v });
  };
  const openCreate = () => { setForm(blank); setEditId(null); setOpen(true); };
  const openEdit = (c) => { setForm(c); setEditId(c._id); setOpen(true); };

  const save = async () => {
    if (!form.title || !form.description) return toast.error("Title and description are required");
    try {
      if (editId) await campaignApi.update(editId, form); else await campaignApi.create(form);
      toast.success(editId ? "Campaign updated" : "Campaign created");
      setOpen(false); load();
    } catch (e) { toast.error(e.message); }
  };
  const remove = async (id) => {
    if (!confirm("Delete this campaign?")) return;
    try { await campaignApi.remove(id); toast.success("Campaign deleted"); load(); } catch (e) { toast.error(e.message); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-extrabold">Campaigns</h1>
        <button onClick={openCreate} className="btn-primary"><Plus size={16} /> New campaign</button>
      </div>

      {!campaigns ? <Loader /> : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((c) => (
            <div key={c._id} className="relative">
              <div className="absolute right-3 top-3 z-10 flex gap-1">
                <button onClick={() => openEdit(c)} className="grid h-8 w-8 place-items-center rounded-lg bg-white/90 text-plume-600 shadow hover:bg-white"><Pencil size={14} /></button>
                <button onClick={() => remove(c._id)} className="grid h-8 w-8 place-items-center rounded-lg bg-white/90 text-red-500 shadow hover:bg-white"><Trash2 size={14} /></button>
              </div>
              <CampaignCard campaign={c} />
            </div>
          ))}
          {campaigns.length === 0 && <p className="col-span-full text-ink-mute">No campaigns yet.</p>}
        </div>
      )}

      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" onClick={() => setOpen(false)}>
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 dark:bg-ink-soft" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">{editId ? "Edit campaign" : "New campaign"}</h3>
              <button onClick={() => setOpen(false)}><X /></button>
            </div>
            <div className="grid gap-3">
              <div><label className="label">Title</label><input className="input" value={form.title} onChange={set("title")} /></div>
              <div><label className="label">Description</label><textarea className="input min-h-20" value={form.description} onChange={set("description")} /></div>
              <div><label className="label">Category</label><input className="input" value={form.category} onChange={set("category")} /></div>
              <div className="grid grid-cols-3 gap-3">
                <div><label className="label">Goal ₹</label><input className="input" type="number" value={form.goalAmount} onChange={set("goalAmount")} /></div>
                <div><label className="label">Raised ₹</label><input className="input" type="number" value={form.raisedAmount} onChange={set("raisedAmount")} /></div>
                <div><label className="label">Participants</label><input className="input" type="number" value={form.participants} onChange={set("participants")} /></div>
              </div>
              <button onClick={save} className="btn-primary mt-2">{editId ? "Update campaign" : "Create campaign"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
