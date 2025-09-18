# Full-stack To-Do App (Backend + Frontend)

This repository contains:
- `backend/` : Node.js + Express + MongoDB API
- `frontend/`: Vite + React app that consumes the API

## Quick start (local)
1. Start MongoDB locally or use MongoDB Atlas and get MONGO_URI.
2. Backend:
   ```
   cd backend
   cp .env.example .env
   # edit .env to add MONGO_URI
   npm install
   npm run dev
   ```
3. Frontend:
   ```
   cd frontend
   npm install
   npm run dev
   ```
4. Open frontend (Vite will show the URL, commonly http://localhost:5173)

## Deploy
- Backend: Deploy to Render. Set environment variable `MONGO_URI`. Start command: `npm start`.
- Frontend: Build and deploy to Netlify. Set environment variable `VITE_API_BASE` to your backend URL.

## Notes
- This starter includes basic validation and error handling.
- Modify and enhance UI, add authentication, or use a database seed script as needed.
