# CrowdCred

A full-stack community learning and monetization platform — courses, social feed, hackathons, and job listings.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, TanStack Query
- **Backend**: Flask 3, SQLAlchemy, SQLite, Flask-JWT-Extended, bcrypt

## Getting Started

### Prerequisites

- Python 3.10+
- Node.js 18+

### 1. Install backend dependencies

```bash
pip install -r backend/requirements.txt
```

### 2. Start the backend

```bash
python run.py
```

Backend runs at `http://localhost:5000`

> If port 5000 is in use, open PowerShell as Administrator and run:
> `netstat -ano | findstr :5000` then `taskkill /PID <PID> /F`

### 3. Install frontend dependencies

```bash
npm install
```

### 4. Start the frontend

```bash
npm run dev
```

Frontend runs at `http://localhost:8080`

## Git Workflow

```bash
git status
git add .
git commit -m "your message"
git pull --rebase origin main
git push origin main
```

## Project Structure

```
Crowdcred/
├── backend/
│   ├── app.py          # Flask app factory
│   ├── config.py       # Configuration (DB, JWT, email, Razorpay)
│   ├── models/         # SQLAlchemy models
│   ├── routes/         # API blueprints (auth, post, course, payment, hackathon, notification)
│   ├── services/       # Payment, email, certificate services
│   └── utils/          # JWT helpers and decorators
└── src/
    ├── pages/          # React pages (Feed, Courses, Events, Jobs, Leaderboard, Profile)
    ├── components/     # UI components
    └── lib/api.ts      # API client
```

## Features

- **Auth** — Register/login with JWT tokens
- **Social Feed** — Posts, comments, likes, saves, user blocking, leaderboard
- **Courses** — Create, browse, enroll, Razorpay payments, certificates
- **Hackathons** — Events, registrations, project submissions
- **Jobs** — Internship and job listings
- **Notifications** — Event-driven alerts (enrollment, payments)

## Environment Variables

All config has safe defaults for development. For production, set these in a `.env` file:

| Variable | Description |
|----------|-------------|
| `SECRET_KEY` | Flask session secret |
| `JWT_SECRET_KEY` | JWT signing key |
| `DATABASE_URL` | PostgreSQL URI (defaults to SQLite) |
| `MAIL_USERNAME` | Gmail address for notifications |
| `MAIL_PASSWORD` | Gmail app password |
| `RAZORPAY_KEY_ID` | Razorpay key ID |
| `RAZORPAY_KEY_SECRET` | Razorpay key secret |
