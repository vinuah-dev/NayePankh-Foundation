// Standalone server entry (local dev, Render, Railway, etc.).
import app from "./app.js";

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🌱 NayePankh AI backend running on http://localhost:${PORT}`));
