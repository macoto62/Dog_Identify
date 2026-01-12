# Paw Identify

A gamified dog breed identification application designed to help users learn dog breeds through quizzes.

## Features
- **Interactive Quiz**: Identify dog breeds from photos.
- **Collection**: Unlock breeds as you identify them.
- **Detailed Views**: Learn about temperament, stats, and life span.
- **Bilingual**: Currently populated with Traditional Chinese data.

## Tech Stack
- **Frontend**: React, Vite, TailwindCSS, Zustand.
- **Backend**: Python FastAPI, SQLModel.
- **Database**: SQLite (auto-seeded).

## Setup

### Backend
```bash
cd backend
uv run uvicorn app.main:app --port 8000 --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Spec
See `specs/` directory for detailed documentation.
