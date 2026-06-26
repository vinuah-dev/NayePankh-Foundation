import { useEffect, useState } from "react";
import { Heart, Calendar } from "lucide-react";
import { donationApi } from "../../services/index.js";
import Loader from "../../components/Loader.jsx";

export default function Donations() {
  const [donations, setDonations] = useState(null);
  useEffect(() => { donationApi.myDonations().then((r) => setDonations(r.donations)).catch(() => setDonations([])); }, []);
  if (!donations) return <Loader />;

  const total = donations.reduce((s, d) => s + (d.amount || 0), 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold">My donations</h1>
        <p className="mt-1 text-ink-mute dark:text-paper/60">Aapke saare contributions ka history.</p>
      </div>

      {donations.length === 0 ? (
        <div className="card text-center">
          <Heart size={48} className="mx-auto text-marigold-500" />
          <p className="mt-3 text-ink-mute dark:text-paper/60">Abhi tak koi donation nahi. Campaigns page se kisi cause ko support karo.</p>
        </div>
      ) : (
        <>
          <div className="card flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-marigold-400/10 text-marigold-500"><Heart size={22} /></span>
            <div>
              <p className="font-display text-2xl font-bold">₹{total.toLocaleString("en-IN")}</p>
              <p className="text-sm text-ink-mute dark:text-paper/60">Total contributed across {donations.length} donation(s)</p>
            </div>
          </div>

          <div className="card overflow-x-auto p-0">
            <table className="w-full text-sm">
              <thead className="border-b border-black/5 text-left text-ink-mute dark:border-white/10">
                <tr><th className="p-4">Campaign</th><th className="p-4">Amount</th><th className="p-4">Date</th></tr>
              </thead>
              <tbody>
                {donations.map((d) => (
                  <tr key={d._id} className="border-b border-black/5 last:border-0 dark:border-white/5">
                    <td className="p-4 font-medium">{d.campaignTitle}</td>
                    <td className="p-4 text-plume-600 dark:text-plume-400">₹{(d.amount || 0).toLocaleString("en-IN")}</td>
                    <td className="p-4 text-ink-mute dark:text-paper/60"><span className="flex items-center gap-1.5"><Calendar size={13} /> {d.createdAt?.toDate ? d.createdAt.toDate().toLocaleDateString("en-IN") : "—"}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
