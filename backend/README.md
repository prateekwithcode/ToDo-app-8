# To-Do Backend (Node.js + Express + MongoDB)

## Setup

1. Copy `.env.example` to `.env` and fill `MONGO_URI` and `PORT`.
2. Install dependencies:
   ```
   cd backend
   npm install
   ```
3. Run server:
   - Dev: `npm run dev` (requires nodemon)
   - Prod: `npm start`

## API Endpoints
- GET /api/tasks
- GET /api/tasks/:id
- GET /api/tasks/search?q=keyword
- POST /api/tasks
- PUT /api/tasks/:id
- PATCH /api/tasks/:id/status
- DELETE /api/tasks/:id

## Deploy
- On Render: Create a Web Service, set the start command `npm start`, add environment variable `MONGO_URI`.
