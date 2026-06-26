import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend,
} from "recharts";
import { Download } from "lucide-react";
import { analyticsApi } from "../../services/index.js";
import Loader from "../../components/Loader.jsx";

export default function AdminAnalytics() {
  const [growth, setGrowth] = useState(null);
  const [events, setEvents] = useState(null);
  const [campaigns, setCampaigns] = useState(null);

  useEffect(() => {
    analyticsApi.growth().then((r) => setGrowth(r.data)).catch(() => setGrowth([]));
    analyticsApi.events().then((r) => setEvents(r.data)).catch(() => setEvents([]));
    analyticsApi.campaigns().then((r) => setCampaigns(r.data)).catch(() => setCampaigns([]));
  }, []);

  // CSV is built entirely client-side from Firestore data (no server endpoint).
  const exportCsv = async () => {
    try {
      const rows = await analyticsApi.reportData();
      if (!rows.length) return toast.error("No data to export");
      const headers = Object.keys(rows[0]);
      const csv = [
        headers.join(","),
        ...rows.map((r) => headers.map((h) => `"${String(r[h]).replace(/"/g, '""')}"`).join(",")),
      ].join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `nayepankh-volunteers-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("Report downloaded");
    } catch (e) { toast.error(e.message); }
  };

  if (!growth || !events || !campaigns) return <Loader />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-extrabold">Analytics</h1>
        <button onClick={exportCsv} className="btn-primary"><Download size={16} /> Export CSV</button>
      </div>

      <div className="card">
        <h3 className="mb-4 font-display font-bold">Volunteer growth</h3>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={growth}>
            <CartesianGrid strokeDasharray="3 3" stroke="#0f9d6b22" />
            <XAxis dataKey="month" fontSize={12} /><YAxis fontSize={12} allowDecimals={false} />
            <Tooltip /><Line type="monotone" dataKey="volunteers" stroke="#0f9d6b" strokeWidth={3} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h3 className="mb-4 font-display font-bold">Event participation</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={events}>
              <CartesianGrid strokeDasharray="3 3" stroke="#0f9d6b22" />
              <XAxis dataKey="name" fontSize={11} /><YAxis fontSize={12} allowDecimals={false} /><Tooltip /><Legend />
              <Bar dataKey="registered" fill="#0f9d6b" radius={[6, 6, 0, 0]} />
              <Bar dataKey="capacity" fill="#f5a524" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3 className="mb-4 font-display font-bold">Campaign performance</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={campaigns}>
              <CartesianGrid strokeDasharray="3 3" stroke="#0f9d6b22" />
              <XAxis dataKey="name" fontSize={11} /><YAxis fontSize={12} /><Tooltip /><Legend />
              <Bar dataKey="raised" fill="#0f9d6b" radius={[6, 6, 0, 0]} />
              <Bar dataKey="goal" fill="#f5a524" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
