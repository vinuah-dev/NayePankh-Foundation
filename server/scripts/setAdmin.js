// Promote an existing user to admin: node scripts/setAdmin.js user@email.com
import { adminAuth, adminDb } from "../firebaseAdmin.js";

const email = process.argv[2];
if (!email) { console.error("Usage: node scripts/setAdmin.js <email>"); process.exit(1); }

const run = async () => {
  const user = await adminAuth.getUserByEmail(email);
  await adminAuth.setCustomUserClaims(user.uid, { admin: true });
  await adminDb.collection("users").doc(user.uid).set({ role: "admin", status: "approved" }, { merge: true });
  console.log(`✓ ${email} is now an admin. They must sign out and back in for the claim to apply.`);
  process.exit(0);
};

run().catch((e) => { console.error(e.message); process.exit(1); });
