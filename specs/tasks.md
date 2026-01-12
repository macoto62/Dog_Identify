# Implementation Tasks

## Phase 1: Backend Foundation & Data Seeding
- [x] **1.1 Project Initialization** <!-- id: 0 -->
    - Create `backend` directory.
    - Initialize `uv` project.
    - Install `fastapi`, `sqlmodel`, `uvicorn`.
- [x] **1.2 Database Schema** <!-- id: 1 -->
    - Create `backend/app/models.py`.
    - Define `DogBreed`, `Trait`, and `BreedTraitLink` classes using SQLModel.
- [x] **1.3 Database Setup** <!-- id: 2 -->
    - Create `backend/app/database.py` (SQLite engine).
    - Create `backend/app/main.py` with DB startup event (create tables).
- [x] **1.4 Seed Data Logic** <!-- id: 3 -->
    - Create a JSON file `backend/data/breeds.json` with at least 5 sample breeds.
    - Write a utility function `backend/app/seed.py` to populate DB from JSON on startup if empty.
- [x] **1.5 Basic Read Endpoints** <!-- id: 4 -->
    - Implement `GET /api/v1/breeds` (List all).
    - Implement `GET /api/v1/breeds/{id}` (Detail view).

## Phase 2: Game Logic API
- [x] **2.1 Quiz Service** <!-- id: 5 -->
    - Create `backend/app/services/quiz.py`.
    - Implement `get_random_question()` logic (Pick 1 correct, 3 random distractors).
- [x] **2.2 API: New Question** <!-- id: 6 -->
    - Implement `GET /api/v1/quiz/new`.
    - Define Response Pydantic Model (hiding specific correct answer).
- [x] **2.3 API: Check Answer** <!-- id: 7 -->
    - Implement `POST /api/v1/quiz/check`.
    - Validate logic: `input_id == correct_id`.
    - Return `is_correct` boolean and `correct_breed_id`.

## Phase 3: Frontend Skeleton & Game Loop
- [x] **3.1 Frontend Initialization** <!-- id: 8 -->
    - Create `frontend` directory using Vite (React + TS).
    - Install `axios`, `zustand`, `tailwindcss`, `postcss`, `autoprefixer`.
    - Configure Tailwind.
- [x] **3.2 API Client & Types** <!-- id: 9 -->
    - Define TypeScript interfaces matching Backend Models (`Breed`, `QuizQuestion`).
    - Set up `api/client.ts` with Axios instance.
- [x] **3.3 State Management** <!-- id: 10 -->
    - Create `stores/useQuizStore.ts` using Zustand.
    - Actions: `fetchQuestion`, `submitAnswer`, `reset`.
- [x] **3.4 Quiz Components** <!-- id: 11 -->
    - `QuizCard`: Displays Image.
    - `OptionButton`: Displays breed name.
    - `FeedbackOverlay`: Shows Correct/Wrong state + "Next" button.
- [x] **3.5 Main Game View** <!-- id: 12 -->
    - Assemble components in `App.tsx` to complete the loop: Fetch -> Play -> Feedback -> Next.

## Phase 4: Detail View & Discovery
- [x] **4.1 Dog Detail View** <!-- id: 13 -->
    - Create route/page `/breed/:id`.
    - Display Image, Stats (Energy/Care), and Tags.
- [x] **4.2 Progress Persistence** <!-- id: 14 -->
    - data: Create `stores/useProgressStore.ts` with persist middleware (localStorage).
    - logic: When `quiz/check` returns correct, add ID to `unlockedBreeds` set.
- [x] **4.3 Discovery Dashboard** <!-- id: 15 -->
    - Create route/page `/collection`.
    - Fetch all breeds.
    - Render Grid: "Seen" (Color) vs "Unseen" (Gray/Silhouette).
- [x] **4.4 Navigation & Polish** <!-- id: 16 -->
    - Add "Collection" button to Main Menu.
    - Add "Back to Game" from Detail View.
