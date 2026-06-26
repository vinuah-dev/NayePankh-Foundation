import { db, auth } from "../firebase/config.js";
import { collection, addDoc, getDocs, doc, updateDoc, query, where, serverTimestamp, increment } from "firebase/firestore";

const sortByDateDesc = (docs) =>
  docs.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));

export const donationApi = {
  // Record a donation (no payment gateway yet) + bump the campaign total.
  donate: async (campaign, amount) => {
    const amt = Number(amount);
    if (!amt || amt <= 0) throw new Error("Enter a valid amount");
    const u = auth.currentUser;
    if (!u) throw new Error("Please login to donate");
    await addDoc(collection(db, "donations"), {
      donorId: u.uid,
      donorName: u.displayName || "Donor",
      campaignId: campaign._id,
      campaignTitle: campaign.title,
      amount: amt,
      createdAt: serverTimestamp(),
    });
    await updateDoc(doc(db, "campaigns", campaign._id), {
      raisedAmount: increment(amt),
      participants: increment(1),
    });
    return { success: true };
  },

  // Donor's own donation history (sorted client-side to avoid composite index).
  myDonations: async () => {
    const snap = await getDocs(query(collection(db, "donations"), where("donorId", "==", auth.currentUser.uid)));
    return { donations: sortByDateDesc(snap.docs.map((d) => ({ _id: d.id, ...d.data() }))) };
  },

  // Admin: all donations
  list: async () => {
    const snap = await getDocs(collection(db, "donations"));
    return { donations: sortByDateDesc(snap.docs.map((d) => ({ _id: d.id, ...d.data() }))) };
  },
};
