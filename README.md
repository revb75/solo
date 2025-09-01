# Chat MVP (HTML + Node API) — PubNub

This is a tiny, safe, policy‑compliant chat MVP for an **HTML app with your own API**.
It uses **PubNub** for in‑app real‑time messaging and an **Express** server as your API scaffold.

## Features
- Realtime 1:1 or room chat (in‑app)
- Message history (optional – enable in PubNub dashboard)
- Presence (users online/typing)
- Basic client‑side profanity filter (placeholder)
- Simple API endpoint (`/health`) you can expand (e.g., token minting, user auth)
- Clean, minimal dark UI

## Quick Start

1) **Install dependencies**

```bash
npm i
```

2) **Copy environment file**

```bash
cp .env.example .env
# Edit .env and paste your PubNub publish/subscribe keys
```

3) **Run the server**

```bash
npm run dev
# http://localhost:5173
```

> The dev script runs both the static server and the API via a single Express process.

## Environment Variables

Create `.env` from `.env.example` and fill in:

```
PUBNUB_PUBLISH_KEY=your_publish_key
PUBNUB_SUBSCRIBE_KEY=your_subscribe_key
# Optional: lock a demo channel name
DEFAULT_CHANNEL=room-1
```

> Tip: For production, consider PubNub **Access Manager (PAM)** to issue scoped tokens per user from the server instead of embedding keys directly in the client.

## Files
- `server.js` — Express server that serves `/public` and exposes a basic `/config` endpoint for the client.
- `public/index.html` — Minimal HTML UI
- `public/styles.css` — Dark, modern styling
- `public/app.js` — PubNub client logic (subscribe, publish, presence, typing)

## Roadmap
- Move to server‑issued PubNub tokens (PAM) and per‑user authorization
- Add media/file messages
- Add serverless moderation via PubNub Functions
- Persist transcripts in your database via webhooks or Functions
