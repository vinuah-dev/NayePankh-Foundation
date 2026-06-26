// Replaces JWT middleware: verifies a Firebase ID token with the Admin SDK.
import { adminAuth } from "../firebaseAdmin.js";

export const verifyToken = async (req, res, next) => {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) return res.status(401).json({ message: "Not authenticated" });

    const decoded = await adminAuth.verifyIdToken(token);
    req.user = decoded; // contains uid, email, and custom claims (e.g. admin)
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};
