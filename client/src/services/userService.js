import { db, auth } from "../firebase/config.js";
import {
  collection, doc, getDoc, getDocs, updateDoc, deleteDoc, query, where,
} from "firebase/firestore";

const usersCol = collection(db, "users");

export const volunteerApi = {
  // Admin: list volunteers (status filter in query, text search client-side).
  list: async ({ search = "", status = "" } = {}) => {
    let q = query(usersCol, where("role", "==", "volunteer"));
    if (status) q = query(usersCol, where("role", "==", "volunteer"), where("status", "==", status));
    const snap = await getDocs(q);
    let volunteers = snap.docs.map((d) => ({ _id: d.id, ...d.data() }));
    if (search) {
      const s = search.toLowerCase();
      volunteers = volunteers.filter(
        (v) =>
          v.name?.toLowerCase().includes(s) ||
          v.email?.toLowerCase().includes(s) ||
          v.city?.toLowerCase().includes(s)
      );
    }
    return { volunteers };
  },

  setStatus: (id, status) => updateDoc(doc(db, "users", id), { status }),
  setHours: (id, hours) => updateDoc(doc(db, "users", id), { volunteerHours: Math.max(0, Number(hours) || 0) }),
  remove: (id) => deleteDoc(doc(db, "users", id)),

  // Self profile
  profile: async () => {
    const snap = await getDoc(doc(db, "users", auth.currentUser.uid));
    return { user: { _id: snap.id, ...snap.data() } };
  },
  updateProfile: async (data) => {
    const ref = doc(db, "users", auth.currentUser.uid);
    await updateDoc(ref, data);
    const snap = await getDoc(ref);
    return { user: { _id: snap.id, ...snap.data() } };
  },

  // Self: registrations joined with events
  myEvents: async () => {
    const snap = await getDocs(
      query(collection(db, "registrations"), where("volunteerId", "==", auth.currentUser.uid))
    );
    const registrations = await Promise.all(
      snap.docs.map(async (d) => {
        const r = d.data();
        const ev = await getDoc(doc(db, "events", r.eventId));
        return { _id: d.id, status: r.status, event: ev.exists() ? { _id: ev.id, ...ev.data() } : null };
      })
    );
    return { registrations };
  },
};
