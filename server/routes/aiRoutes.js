import { Router } from "express";
import rateLimit from "express-rate-limit";
import { verifyToken } from "../middleware/verifyToken.js";
import { requireAdmin } from "../middleware/requireAdmin.js";
import {
  volunteerAssistant, recommendRole, faqAssistant, eventFit, certificate,
  campaignContent, generateEmail, eventDescription,
} from "../controllers/aiController.js";

const router = Router();

const aiLimiter = rateLimit({ windowMs: 60 * 1000, max: 20, message: { message: "Too many AI requests, please slow down." } });
router.use(aiLimiter);

// Public AI features
router.post("/assistant", volunteerAssistant);
router.post("/recommend-role", recommendRole);
router.post("/faq", faqAssistant);
router.post("/event-fit", eventFit);
router.post("/certificate", certificate);

// Admin-only AI features (Firebase ID token + admin claim required)
router.post("/campaign-content", verifyToken, requireAdmin, campaignContent);
router.post("/email", verifyToken, requireAdmin, generateEmail);
router.post("/event-description", verifyToken, requireAdmin, eventDescription);

export default router;
