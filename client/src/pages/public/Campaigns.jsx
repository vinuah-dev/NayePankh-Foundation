import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Heart, X } from "lucide-react";
import { campaignApi, donationApi } from "../../services/index.js";
import { useAuth } from "../../context/AuthContext.jsx";
import SectionHeading from "../../components/SectionHeading.jsx";
import CampaignCard from "../../components/CampaignCard.jsx";
import Loader from "../../components/Loader.jsx";

const QUICK = [100, 250, 500, 1000];

export default function Campaigns() {
  const { user } = useAuth();
  const [campaigns, setCampaigns] = useState(null);
  const [active, setActive] = useState(null);   // campaign in donate modal
  const [amount, setAmount] = useState("");
  const [busy, setBusy] = useState(false);

  const load = () => campaignApi.list()
    .then((r) => setCampaigns(r.campaigns.filter((c) => c.isActive !== false)))
    .catch(() => setCampaigns([]));
  useEffect(() => { load(); }, []);

  const openDonate = (c) => {
    if (!user) return toast.error("Please login to donate");
    setActive(c); setAmount("");
  };

  const donate = async () => {
    setBusy(true);
    try {
      await donationApi.donate(active, amount);
      toast.success("Thank you for your donation! ❤️");
      setActive(null); load();
    } catch (e) { toast.error(e.message); } finally { setBusy(false); }
  };

  if (!campaigns) return <Loader />;

  return (
    <div className="container-x py-16">
      <SectionHeading eyebrow="Active now" title="Campaigns & awareness programs" center
        subtitle="Support a cause that moves you — every contribution adds lift." />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {campaigns.length === 0 && <p className="col-span-full text-center text-ink-mute">No active campaigns right now.</p>}
        {campaigns.map((c) => (
          <div key={c._id} className="flex flex-col gap-3">
            <CampaignCard campaign={c} />
            <button onClick={() => openDonate(c)} className="btn-primary"><Heart size={16} /> Donate</button>
          </div>
        ))}
      </div>

      {active && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" onClick={() => setActive(null)}>
          <div className="w-full max-w-md rounded-2xl bg-white p-6 dark:bg-ink-soft" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">Donate to {active.title}</h3>
              <button onClick={() => setActive(null)}><X /></button>
            </div>
            <label className="label">Amount (₹)</label>
            <input className="input" type="number" min="1" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Enter amount" />
            <div className="mt-3 flex flex-wrap gap-2">
              {QUICK.map((q) => (
                <button key={q} onClick={() => setAmount(String(q))} className="rounded-full bg-plume-50 px-3.5 py-1.5 text-sm text-plume-700 dark:bg-white/5 dark:text-plume-300">₹{q}</button>
              ))}
            </div>
            <p className="mt-3 text-xs text-ink-mute dark:text-paper/50">Payment gateway abhi nahi laga — ye donation record ho jaayega aur tumhari history me dikhega.</p>
            <button onClick={donate} disabled={busy} className="btn-primary mt-4 w-full"><Heart size={16} /> {busy ? "Processing…" : "Confirm donation"}</button>
          </div>
        </div>
      )}
    </div>
  );
}
