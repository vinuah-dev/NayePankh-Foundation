// Seeds Firestore with a demo admin + sample events/campaigns using the Admin SDK.
// Run: npm run seed   (requires server/.env with the service account)
import { adminAuth, adminDb } from "../firebaseAdmin.js";

const ADMIN_EMAIL = "admin@nayepankh.org";
const ADMIN_PASSWORD = "admin123";

const events = [
  { title: "Rural School Book Drive", description: "Collect and distribute books to under-resourced rural schools.", category: "Education", location: "Nagpur", date: "2025-09-20", capacity: 60, objectives: "Distribute 2000 books", requirements: "Enthusiasm and a few free hours" },
  { title: "Clean River Awareness Walk", description: "A community walk spreading awareness about river pollution.", category: "Awareness", location: "Pune", date: "2025-09-28", capacity: 120, objectives: "Reach 5000 citizens", requirements: "Comfortable walking shoes" },
  { title: "Youth Skill Workshop", description: "Teach digital and communication skills to college students.", category: "Youth Empowerment", location: "Mumbai", date: "2025-10-05", capacity: 40, objectives: "Train 40 youth", requirements: "Domain expertise welcome" },
];

const campaigns = [
  { title: "Winter Blanket Drive", description: "Provide warm blankets to families in need this winter.", category: "Community", goalAmount: 200000, raisedAmount: 124000, participants: 230, isActive: true },
  { title: "Digital Literacy for All", description: "Fund tablets and training for rural learning centres.", category: "Education", goalAmount: 350000, raisedAmount: 98000, participants: 140, isActive: true },
];

const run = async () => {
  // 1. Admin user
  let uid;
  try {
    const u = await adminAuth.createUser({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD, displayName: "NayePankh Admin" });
    uid = u.uid;
    console.log("✓ Admin auth user created");
  } catch (e) {
    if (e.code === "auth/email-already-exists") {
      uid = (await adminAuth.getUserByEmail(ADMIN_EMAIL)).uid;
      console.log("• Admin already exists, reusing");
    } else throw e;
  }
  await adminAuth.setCustomUserClaims(uid, { admin: true });
  await adminDb.collection("users").doc(uid).set({
    name: "NayePankh Admin", email: ADMIN_EMAIL, role: "admin", status: "approved",
    skills: [], interests: [], badges: [], volunteerHours: 0, activity: [], createdAt: new Date(),
  }, { merge: true });
  console.log("✓ Admin claim + profile set");

  // 2. Events
  for (const e of events) {
    await adminDb.collection("events").add({ ...e, registeredVolunteers: [], status: "upcoming", createdBy: uid, createdAt: new Date() });
  }
  console.log(`✓ ${events.length} events seeded`);

  // 3. Campaigns
  for (const c of campaigns) {
    await adminDb.collection("campaigns").add({ ...c, createdBy: uid, createdAt: new Date() });
  }
  console.log(`✓ ${campaigns.length} campaigns seeded`);

  console.log(`\nDone! Login as ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`);
  process.exit(0);
};

run().catch((e) => { console.error(e); process.exit(1); });
