import express from "express";
import morgan from "morgan";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(morgan("tiny"));
app.use(express.json());

// Simple health check
app.get("/health", (_req, res) => {
  res.json({ ok: true, uptime: process.uptime() });
});

// Expose minimal client config (DO NOT leak secrets beyond what's necessary for MVP)
// For production, replace this with a server-issued PubNub PAM token.
app.get("/config", (_req, res) => {
  const cfg = {
    publishKey: process.env.PUBNUB_PUBLISH_KEY || "",
    subscribeKey: process.env.PUBNUB_SUBSCRIBE_KEY || "",
    defaultChannel: process.env.DEFAULT_CHANNEL || "room-1"
  };
  res.json(cfg);
});

// Serve static files
app.use("/", express.static(path.join(__dirname, "public")));

const port = process.env.PORT || 5173;
app.listen(port, () => console.log(`Chat MVP running on http://localhost:${port}`));
