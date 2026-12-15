# Stride — AI-Driven Gamified Fitness Ecosystem

Stride is a fitness and wellness platform for activity tracking, AI-powered fitness assistance, challenges, leaderboards, events, and community features.

## Technology

- Frontend: HTML, CSS, and JavaScript
- Backend: Node.js and Express
- Database: MongoDB with Mongoose
- AI integrations: Google Gemini and OpenAI

## Project structure

```text
project/
├── index.html                 # Standalone frontend
├── stride/
│   ├── frontend/              # Frontend application source
│   └── backend/               # Express API, routes, and models
├── database/                  # Database setup and seed files
├── frontend-legacy/           # Legacy frontend experiments
└── archive/
    └── root-copies/           # Earlier root-level source snapshots
```

## Run the backend

```bash
cd stride/backend
npm install
node server.js
```

Configure the required environment variables in `stride/backend/.env` before starting the server.
