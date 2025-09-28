# Fitness Backend

Simple Node/Express backend for Fitness-Track frontend.

## Setup

1. Create a `.env` file:
```
PORT=4000
JWT_SECRET=change_this_in_production
MONGODB_URI=mongodb://127.0.0.1:27017/fitness
```
2. Install deps and run:
```
npm install
npm run dev
```

## API
- GET /health
- Auth
  - POST /api/auth/register { name, email, password }
  - POST /api/auth/login { email, password }
- Users
  - GET /api/users/me (Bearer token)
  - PUT /api/users/me { name } (Bearer token)
- Workouts (Bearer token)
  - GET /api/workouts
  - POST /api/workouts { date, type, durationMins, notes? }
  - PUT /api/workouts/:id
  - DELETE /api/workouts/:id
- Goals (Bearer token)
  - GET /api/goals
  - POST /api/goals { title, target, dueDate? }
  - PUT /api/goals/:id
  - DELETE /api/goals/:id

Data stored in MongoDB. Ensure MongoDB is running locally or provide a cloud URI.
