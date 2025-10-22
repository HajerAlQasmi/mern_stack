## Projects + Tasks Fullstack App

This repo contains:

- backend/ : Node.js + Express + MongoDB API
- frontend/: React + Vite UI

Requirements:
- Node 18+
- MongoDB (local or Atlas)

## Backend
cd backend
cp .env.example .env
# edit .env to set MONGO_URI
npm install
npm run dev

API runs by default on PORT (e.g. 5000)

Endpoints:
GET /api/projects
POST /api/projects
PUT /api/projects/:id
DELETE /api/projects/:id
GET /api/projects/:id/tasks
POST /api/projects/:id/tasks
PUT /api/tasks/:id
DELETE /api/tasks/:id

## Frontend
cd frontend
npm install
# optionally set VITE_API_BASE in .env
npm run start
# open http://localhost:5173

## Notes
- Deleting a project deletes its tasks.
- Validation and error handling present in controllers.
- For production, enable proper CORS origin restrictions and sanitize inputs.
