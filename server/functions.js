// Firebase Functions entry: deploy the same Express app as an HTTPS function.
// Deployed URL becomes: https://<region>-<project>.cloudfunctions.net/api
import { onRequest } from "firebase-functions/v2/https";
import app from "./app.js";

export const api = onRequest({ region: "us-central1", cors: true }, app);
