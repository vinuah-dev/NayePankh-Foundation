import { db } from "../firebase/config.js";
import { collection, getDocs, query, where } from "firebase/firestore";

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const allVolunteers = async () => {
  const snap = await getDocs(query(collection(db, "users"), where("role", "==", "volunteer")));
  return snap.docs.map((d) => ({ _id: d.id, ...d.data() }));
};

export const analyticsApi = {
  overview: async () => {
    const [vols, events, campaigns] = await Promise.all([
      allVolunteers(),
      getDocs(collection(db, "events")),
      getDocs(collection(db, "campaigns")),
    ]);
    return {
      stats: {
        totalVolunteers: vols.length,
        activeVolunteers: vols.filter((v) => v.status === "approved").length,
        totalEvents: events.size,
        totalCampaigns: campaigns.size,
        totalHours: vols.reduce((s, v) => s + (v.volunteerHours || 0), 0),
      },
    };
  },

  growth: async () => {
    const vols = await allVolunteers();
    const buckets = {};
    vols.forEach((v) => {
      const dt = v.createdAt?.toDate ? v.createdAt.toDate() : new Date();
      const key = `${MONTHS[dt.getMonth()]} ${dt.getFullYear()}`;
      buckets[key] = (buckets[key] || 0) + 1;
    });
    return { data: Object.entries(buckets).map(([month, volunteers]) => ({ month, volunteers })) };
  },

  events: async () => {
    const snap = await getDocs(collection(db, "events"));
    return {
      data: snap.docs.slice(0, 8).map((d) => {
        const e = d.data();
        return { name: e.title, registered: e.registeredVolunteers?.length || 0, capacity: e.capacity };
      }),
    };
  },

  campaigns: async () => {
    const snap = await getDocs(collection(db, "campaigns"));
    return {
      data: snap.docs.slice(0, 8).map((d) => {
        const c = d.data();
        return { name: c.title, participants: c.participants, raised: c.raisedAmount, goal: c.goalAmount };
      }),
    };
  },

  // Returns rows for CSV export (built client-side).
  reportData: async () => {
    const vols = await allVolunteers();
    return vols.map((v) => ({
      Name: v.name,
      Email: v.email,
      City: v.city || "-",
      Status: v.status,
      Skills: (v.skills || []).join("; "),
      Hours: v.volunteerHours || 0,
    }));
  },
};
