# BuildCraft Backend (MERN)

Express + MongoDB (Mongoose) API for the BuildCraft frontend.

## Structure

```
backend/
  config/db.js           → MongoDB connection
  models/                → Mongoose schemas
  controllers/           → Business logic
  routes/                → API routes
  seed/seedData.js       → Seed projects/services/team/testimonials
  server.js              → App entry
  .env                   → Secrets (not committed)
```

## Setup

```bash
cd backend
npm install
```

Create `backend/.env`:

```
PORT=5000
MONGODB_URI=mongodb+srv://USER:PASS@cluster0.xxxxx.mongodb.net/buildcraft
FRONTEND_URL=http://localhost:3000
```

Seed database once:

```bash
npm run seed
```

Start API:

```bash
npm run dev
```

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Health + DB status |
| POST | `/api/contact` | Save contact form → MongoDB |
| GET | `/api/contact` | List contact messages |
| POST | `/api/newsletter` | Save subscriber → MongoDB |
| GET | `/api/newsletter` | List subscribers |
| GET | `/api/projects` | Projects from MongoDB |
| GET | `/api/projects/:id` | Single project |
| GET | `/api/services` | Services from MongoDB |
| GET | `/api/testimonials` | Testimonials from MongoDB |
| GET | `/api/team` | Team from MongoDB |
