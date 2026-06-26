import { useEffect, useState, useCallback } from "react";
import toast from "react-hot-toast";
import { Search, Check, X, Trash2 } from "lucide-react";
import { volunteerApi } from "../../services/index.js";
import Loader from "../../components/Loader.jsx";

export default function AdminVolunteers() {
  const [volunteers, setVolunteers] = useState(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const load = useCallback(async () => {
    setVolunteers(null);
    const r = await volunteerApi.list({ search, status });
    setVolunteers(r.volunteers);
  }, [search, status]);

  useEffect(() => { const t = setTimeout(load, 300); return () => clearTimeout(t); }, [load]);

  const setStat = async (id, s) => {
    try { await volunteerApi.setStatus(id, s); toast.success(`Volunteer ${s}`); load(); }
    catch (e) { toast.error(e.message); }
  };
  const remove = async (id) => {
    if (!confirm("Remove this volunteer?")) return;
    try { await volunteerApi.remove(id); toast.success("Volunteer removed"); load(); }
    catch (e) { toast.error(e.message); }
  };

  const badge = { approved: "bg-plume-50 text-plume-600", pending: "bg-marigold-400/10 text-marigold-600", rejected: "bg-red-50 text-red-500" };

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-extrabold">Volunteers</h1>

      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-52 flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-mute" />
          <input className="input pl-9" placeholder="Search by name, email, city…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select className="input max-w-44" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option><option value="pending">Pending</option><option value="approved">Approved</option><option value="rejected">Rejected</option>
        </select>
      </div>

      {!volunteers ? <Loader /> : (
        <div className="card overflow-x-auto p-0">
          <table className="w-full text-sm">
            <thead className="border-b border-black/5 text-left text-ink-mute dark:border-white/10">
              <tr><th className="p-4">Name</th><th className="p-4">City</th><th className="p-4">Skills</th><th className="p-4">Hours</th><th className="p-4">Status</th><th className="p-4 text-right">Actions</th></tr>
            </thead>
            <tbody>
              {volunteers.map((v) => (
                <tr key={v._id} className="border-b border-black/5 last:border-0 dark:border-white/5">
                  <td className="p-4"><p className="font-medium">{v.name}</p><p className="text-xs text-ink-mute dark:text-paper/50">{v.email}</p></td>
                  <td className="p-4 text-ink-mute dark:text-paper/70">{v.city || "—"}</td>
                  <td className="p-4 text-ink-mute dark:text-paper/70">{(v.skills || []).slice(0, 2).join(", ") || "—"}</td>
                  <td className="p-4">{v.volunteerHours || 0}</td>
                  <td className="p-4"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${badge[v.status]}`}>{v.status}</span></td>
                  <td className="p-4">
                    <div className="flex justify-end gap-1.5">
                      {v.status !== "approved" && <button onClick={() => setStat(v._id, "approved")} title="Approve" className="grid h-8 w-8 place-items-center rounded-lg bg-plume-50 text-plume-600 hover:bg-plume-100"><Check size={15} /></button>}
                      {v.status !== "rejected" && <button onClick={() => setStat(v._id, "rejected")} title="Reject" className="grid h-8 w-8 place-items-center rounded-lg bg-marigold-400/10 text-marigold-600 hover:bg-marigold-400/20"><X size={15} /></button>}
                      <button onClick={() => remove(v._id)} title="Delete" className="grid h-8 w-8 place-items-center rounded-lg bg-red-50 text-red-500 hover:bg-red-100"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {volunteers.length === 0 && <tr><td colSpan="6" className="p-8 text-center text-ink-mute">No volunteers found.</td></tr>}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
