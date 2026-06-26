import { db, auth } from "../firebase/config.js";
import {
  collection, doc, getDoc, getDocs, addDoc, updateDoc, deleteDoc,
  serverTimestamp, arrayUnion, query, orderBy, setDoc,
} from "firebase/firestore";

const col = collection(db, "events");

export const eventApi = {
  list: async () => {
    const snap = await getDocs(query(col, orderBy("date", "asc")));
    return { events: snap.docs.map((d) => ({ _id: d.id, ...d.data() })) };
  },
  get: async (id) => {
    const snap = await getDoc(doc(db, "events", id));
    return { event: snap.exists() ? { _id: snap.id, ...snap.data() } : null };
  },
  create: async (data) => {
    const ref = await addDoc(col, {
      ...data,
      capacity: Number(data.capacity) || 100,
      registeredVolunteers: [],
      status: "upcoming",
      createdBy: auth.currentUser?.uid || null,
      createdAt: serverTimestamp(),
    });
    return { _id: ref.id };
  },
  update: (id, data) => updateDoc(doc(db, "events", id), { ...data, capacity: Number(data.capacity) || 100 }),
  remove: (id) => deleteDoc(doc(db, "events", id)),

  // Admin: end an event manually (moves it to history, unlocks certificates).
  end: (id) => updateDoc(doc(db, "events", id), { status: "ended", endedAt: serverTimestamp() }),

  register: async (id, note = "") => {
    const uid = auth.currentUser.uid;
    const regRef = doc(db, "registrations", `${uid}_${id}`);
    const existing = await getDoc(regRef);
    if (existing.exists()) throw new Error("Already registered");

    const evSnap = await getDoc(doc(db, "events", id));
    const ev = evSnap.data();
    if ((ev.registeredVolunteers?.length || 0) >= ev.capacity) throw new Error("Event is full");

    await setDoc(regRef, {
      volunteerId: uid,
      eventId: id,
      eventTitle: ev.title,
      note: note || "",
      status: "registered",
      createdAt: serverTimestamp(),
    });
    await updateDoc(doc(db, "events", id), { registeredVolunteers: arrayUnion(uid) });
    return { success: true };
  },
};
