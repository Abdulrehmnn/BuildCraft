# BuildCraft — MERN Stack

**M**ongoDB + **E**xpress + **R**eact (Next.js) + **N**ode.js construction company site.

## Setup

### 1. Backend (MongoDB API)

```bash
cd backend
npm install
# Ensure backend/.env has MONGODB_URI
npm run seed
npm run dev
```

API: `http://localhost:5000`

### 2. Frontend (Next.js)

```bash
npm install
npm run dev
```

App: `http://localhost:3000`  
API URL: `.env.local` → `NEXT_PUBLIC_API_URL=http://localhost:5000`

## Structure

```
app/ + components/     → React / Next.js frontend
public/images/         → Local images
backend/
  config/db.js         → MongoDB connection
  models/              → Contact, Newsletter, Project, Service, Team, Testimonial
  controllers/         → Request handlers
  routes/              → /api/*
  seed/seedData.js     → Seed content into MongoDB
  server.js
```

## APIs (MongoDB-backed)

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/contact` | Save contact → MongoDB |
| POST | `/api/newsletter` | Save subscriber → MongoDB |
| GET | `/api/projects` | Projects from DB |
| GET | `/api/services` | Services from DB |
| GET | `/api/testimonials` | Testimonials from DB |
| GET | `/api/team` | Team from DB |
| GET | `/api/health` | Health + DB status |
