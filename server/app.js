// Configured Express app. In dev it's API-only; if a built frontend exists at
// client/dist it also serves the SPA, so `node server/index.js` runs everything.
import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { existsSync } from "fs";
import aiRoutes from "./routes/aiRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

dotenv.config();

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || true, credentials: true }));
app.use(express.json());
if (process.env.NODE_ENV !== "production") app.use(morgan("dev"));

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "nayepankh-ai" }));
app.use("/api/ai", aiRoutes);

// Serve the built frontend if present (single-process / production mode).
const distPath = join(__dirname, "../client/dist");
if (existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get(/^\/(?!api).*/, (_req, res) => res.sendFile(join(distPath, "index.html")));
}

app.use(notFound);
app.use(errorHandler);

export default app;
