# BriefReady — AI-Powered Project Brief Generator (MERN Stack)

Turn vague client project requests into grounded, structured, editable project briefs using **MongoDB, Express.js, React.js, Node.js (MERN)** and **Google Gemini AI**.

## Folder Structure
- `server/` — Node.js + Express.js + Mongoose REST API (`/api/health`, `/api/analysis`, `/api/analysis/demo`, `/api/projects`)
- `frontend/` — React 18 + Vite + Vitest UI
- `vercel.json` — Vercel deployment config for `frontend/`

## Quick Start (Local)

### 1. Start Backend (`server/`)
```powershell
cd server
npm install
npm start
```
*(Optional: copy `server/.env.example` to `server/.env` and set `MONGODB_URI` and `GEMINI_API_KEY`. Without them, the server runs with an in-memory fallback and Demo Mode.)*

### 2. Start Frontend (`frontend/`)
```powershell
cd frontend
npm install
npm run dev
```

## Tests
- Backend: `cd server && npm test`
- Frontend: `cd frontend && npm test -- --run`
