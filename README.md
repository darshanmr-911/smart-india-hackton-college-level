# Stride — AI-Driven Gamified Fitness Ecosystem

Stride is a fitness and wellness platform for activity tracking, AI-powered fitness assistance, challenges, leaderboards, events, and community features.

## Features

- AI-assisted fitness guidance and posture correction
- Activity and workout tracking
- Gamification, points, and challenges
- Leaderboards, friends, and community features
- Fitness events, notifications, and progress tracking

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
├── frontend-legacy/           # Legacy experiments and saved GitHub frontend
└── archive/
    └── root-copies/           # Earlier source files and snapshots
```

## Run the backend

```bash
cd stride/backend
cp -n .env.example .env
npm install
npm start
```

Set the MongoDB URI, JWT secret, and Gemini API key in `stride/backend/.env` before starting the server. Use `npm run dev` for automatic restarts during development.
