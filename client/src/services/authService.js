// Firebase Authentication: email/password + Google, with a Firestore user profile.
import { auth, googleProvider, db } from "../firebase/config.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  updateProfile as updateAuthProfile,
} from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

// Create the users/{uid} profile document if it doesn't exist yet.
const ensureUserDoc = async (user, extra = {}) => {
  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    await setDoc(ref, {
      name: user.displayName || extra.name || "Volunteer",
      email: user.email,
      role: "volunteer",
      status: "pending",
      phone: extra.phone || "",
      city: extra.city || "",
      bio: "",
      skills: extra.skills || [],
      interests: extra.interests || [],
      experience: extra.experience || "",
      recommendedRole: "",
      volunteerHours: 0,
      badges: [],
      activity: [{ action: "Account created", date: new Date().toISOString() }],
      createdAt: serverTimestamp(),
    });
  }
  return (await getDoc(ref)).data();
};

// Read the merged auth + profile object used across the app.
export const fetchProfile = async (uid) => {
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? { uid, ...snap.data() } : null;
};

export const registerWithEmail = async ({ name, email, password, ...extra }) => {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  if (name) await updateAuthProfile(cred.user, { displayName: name });
  await ensureUserDoc(cred.user, { name, ...extra });
  return fetchProfile(cred.user.uid);
};

export const loginWithEmail = async ({ email, password }) => {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return fetchProfile(cred.user.uid);
};

export const loginWithGoogle = async () => {
  const cred = await signInWithPopup(auth, googleProvider);
  await ensureUserDoc(cred.user);
  return fetchProfile(cred.user.uid);
};

export const logout = () => signOut(auth);

export const subscribeAuth = (cb) => onAuthStateChanged(auth, cb);
