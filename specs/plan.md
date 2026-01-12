# Technical Implementation Plan

## 1. Architecture Overview
This project follows a modern **Client-Server Architecture** managed within a **Monorepo**.

- **Frontend (Client)**: A React Single Page Application (SPA) responsible for the UI, game loop, and persisting User Progress locally (using `localStorage` or `Zustand` with persistence middleware).
- **Backend (Server)**: A separate FastAPI service responsible for the "Truth" (Breed data), generating unbiased random questions, and serving detailed breed information.
- **Communication**: RESTful API over HTTP.

### Directory Structure
```text
Dog_Identify/
├── backend/                # Python FastAPI
│   ├── app/
│   │   ├── main.py         # Entry point
│   │   ├── models.py       # SQLModel definitions
│   │   ├── database.py     # DB Connection
│   │   ├── api/            # Route handlers
│   │   └── services/       # Business logic (Quiz algo)
│   ├── data/               # Seed data (breeds.json)
│   ├── pyproject.toml      # uv dependencies
│   └── Dockerfile
├── frontend/               # React + Vite
│   ├── src/
│   │   ├── components/     # UI Components
│   │   ├── stores/         # Zustand State (Quiz, Progress)
│   │   ├── types/          # TS Interfaces
│   │   └── api/            # API Client (axios/fetch)
│   ├── index.html
│   └── package.json
└── specs/                  # Documentation
```

## 2. Database Schema Design (SQLModel)
We use **SQLModel** to define both Database Tables and Pydantic Models for API responses.

### ER Diagram Concept
*   **DogBreed** is the central entity.
*   **Trait** allows for flexible filtering and tagging (Relationship: Many-to-Many).
*   *Note: Since users are Guests and progress is local, we do not need a User table.*

### Core Tables

#### 1. DogBreed
| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `UUID` (PK) | Unique Identifier |
| `name` | `String` | Breed Name (e.g., "Shiba Inu") |
| `image_url` | `String` | Primary Image URL |
| `energy_level` | `Integer` | 1-5 scale |
| `care_complexity` | `Integer` | 1-5 scale |
| `temperament_description` | `String` | Human-readable text |
| `description` | `Text` | History/Summary |
| `min_height_cm` | `Float` | |
| `max_height_cm` | `Float` | |
| `min_weight_kg` | `Float` | |
| `max_weight_kg` | `Float` | |

#### 2. Trait
| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `Integer` (PK) | |
| `category` | `String` | Type (e.g., "Personality", "Category") |
| `label` | `String` | Tag Name (e.g., "Clingy", "Guard Dog") |

#### 3. BreedTraitLink (Join Table)
| Field | Type | Description |
| :--- | :--- | :--- |
| `breed_id` | `UUID` (FK) | |
| `trait_id` | `Integer` (FK) | |

## 3. API Strategy
Prefix: `/api/v1`

### Breeds & Details
- `GET /breeds`: List all breeds (Summarized) - Used for "Discovery" completion check.
- `GET /breeds/{id}`: Full detail view.

### Quiz Gameplay
- `GET /quiz/new`: Initiates a quiz question.
    - **Logic**: Backend selects 1 random correct breed + 3 distractors.
    - **Response**: 
      ```json
      {
        "question_id": "uuid",
        "image_url": "...",
        "options": [
          {"id": "uuid", "name": "Shiba Inu"},
          {"id": "uuid", "name": "Akita"}
        ]
      }
      ```
    - **Security**: The response does **not** indicate which option is correct.

- `POST /quiz/check`: Validates the answer.
    - **Body**: `{ "question_id": "...", "selected_breed_id": "..." }` 
    - **Response**: 
      ```json
      { 
        "is_correct": true, 
        "correct_breed_id": "...", 
        "description": "Short motivational text or fact" 
      }
      ```

## 4. Step-by-Step Implementation Strategy

### Phase 1: Backend Core & Data Seeding
- **Goal**: Functional API serving breed data.
- **Tasks**:
    1. Initialize `backend` with `uv` and `fastapi`.
    2. Define `SQLModel` schemas for `DogBreed` and `Trait`.
    3. Create a seed script (`seed_breeds.py`) to load initial data (mock 10-20 breeds) into SQLite.
    4. Implement `GET /breeds` and `GET /breeds/{id}` endpoints.

### Phase 2: Game Logic API
- **Goal**: Backend can generate valid quiz questions with distractors.
- **Tasks**:
    1. Implement "Random Distractor" algorithm in Python (initially random, prepared for upgrade to "visual similarity").
    2. Create `GET /quiz/new` endpoint.
    3. Create `POST /quiz/check` endpoint.
    4. Test API with Swagger UI to ensure the loop works.

### Phase 3: Frontend Skeleton & Game Loop
- **Goal**: User can play the quiz in the browser.
- **Tasks**:
    1. Initialize `frontend` with Vite + React + Tailwind.
    2. Setup `Zustand` store for managing Quiz State (Loading, Question, Feedback).
    3. Build **Quiz Card Component** (Image + Options).
    4. Connect to Backend API (`axios` or `fetch`).
    5. Implement the "Feedback State" (Correct/Wrong overlay).

### Phase 4: Detail View & Discovery (Progress)
- **Goal**: Retention features and polished content.
- **Tasks**:
    1. Build **Dog Detail View** (Charts/Tags) using the data from `GET /breeds/{id}`.
    2. Implement LocalStorage persistence in Zustand (saving `found_breed_ids`).
    3. Build **Discovery Dashboard** (Grid of unlocked dogs).
    4. Final UI Polish (Animations, Transitions).
