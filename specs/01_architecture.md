# Paw Identify - System Architecture

## Overview
"Paw Identify" is a gamified dog breed identification application designed to help users learn dog breeds through quizzes and detailed information cards.

## Tech Stack
### Frontend
- **Framework**: React 19 (Vite)
- **Styling**: TailwindCSS v4
- **State Management**: Zustand
- **Router**: React Router v7
- **Icons**: Lucide React

### Backend
- **Framework**: FastAPI (Python 3.12)
- **Database**: SQLite (via SQLModel)
- **Package Manager**: uv
- **Data Source**: Custom seeded JSON (`breeds.json`) + Dog CEO API for images.

## Architecture Patterns
- **Client-Server**: REST API communication.
- **Micro-database**: Self-contained SQLite database re-seeded on startup if missing.
- **Stateless Auth**: No user login (session-based progress is local/memory for now).

## Data Flow
1. **Initialization**: Backend seeds DB from `data/breeds.json`.
2. **Quiz**:
   - Frontend requests `/api/v1/quiz/new`.
   - Backend selects 4 random breeds (1 correct, 3 distractors).
   - Backend returns `image_url` and `options`.
3. **Answer**:
   - Frontend displays Image + Options.
   - User clicks option.
   - Logic checks correctness (Frontend or Backend). *Current: Frontend receives feedback payload.*
4. **Learning**:
   - User unlocks breeds in `DiscoveryPage` upon correct identification.

## Directory Structure
- `backend/`: API server and database models.
- `frontend/`: React SPA.
- `specs/`: Documentation and Specifications.
