import { db, auth } from "../firebase/config.js";
import { collection, doc, getDocs, addDoc, updateDoc, deleteDoc, serverTimestamp, query, orderBy } from "firebase/firestore";

const col = collection(db, "campaigns");
const num = (v) => Number(v) || 0;

export const campaignApi = {
  list: async () => {
    const snap = await getDocs(query(col, orderBy("createdAt", "desc")));
    return { campaigns: snap.docs.map((d) => ({ _id: d.id, ...d.data() })) };
  },
  create: async (data) => {
    const ref = await addDoc(col, {
      ...data,
      goalAmount: num(data.goalAmount),
      raisedAmount: num(data.raisedAmount),
      participants: num(data.participants),
      isActive: data.isActive ?? true,
      createdBy: auth.currentUser?.uid || null,
      createdAt: serverTimestamp(),
    });
    return { _id: ref.id };
  },
  update: (id, data) =>
    updateDoc(doc(db, "campaigns", id), {
      ...data,
      goalAmount: num(data.goalAmount),
      raisedAmount: num(data.raisedAmount),
      participants: num(data.participants),
    }),
  archive: (id) => updateDoc(doc(db, "campaigns", id), { isActive: false }),   // -> history
  restore: (id) => updateDoc(doc(db, "campaigns", id), { isActive: true }),
  remove: (id) => deleteDoc(doc(db, "campaigns", id)),                          // permanent
};
