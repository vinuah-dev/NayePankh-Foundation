import { db } from "../firebase/config.js";
import { collection, addDoc, getDocs, query, orderBy, serverTimestamp } from "firebase/firestore";

const col = collection(db, "contacts");

export const contactApi = {
  send: async (data) => {
    if (!data.name || !data.email || !data.message) throw new Error("Name, email and message are required");
    await addDoc(col, { ...data, isRead: false, createdAt: serverTimestamp() });
    return { message: "Message sent. We'll be in touch soon!" };
  },
  list: async () => {
    const snap = await getDocs(query(col, orderBy("createdAt", "desc")));
    return { contacts: snap.docs.map((d) => ({ _id: d.id, ...d.data() })) };
  },
};
