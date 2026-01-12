# Data Models

## DogBreed
The core entity representing a specific breed of dog.

| Field | Type | Description |
|-------|------|-------------|
| `id` | UUID | Unique identifier |
| `name` | String | Display name (Traditional Chinese) |
| `image_url` | String | URL to the reference image |
| `energy_level` | Int (1-5) | Energy level rating |
| `care_complexity` | Int (1-5) | Care difficulty rating |
| `temperament_description` | String | Comma-separated or short phrase (Chinese) |
| `description` | String | Full breed description (Chinese) |
| `min_height_cm` | Float | Min height |
| `max_height_cm` | Float | Max height |
| `min_weight_kg` | Float | Min weight |
| `max_weight_kg` | Float | Max weight |
| `min_life_expectancy` | Int | Min life span (years) |
| `max_life_expectancy` | Int | Max life span (years) |

## API Endpoints

### Breeds
- `GET /api/v1/breeds` - List all breeds (Discovery mode).
- `GET /api/v1/breeds/{id}` - Get details for a specific breed.

### Quiz
- `GET /api/v1/quiz/new` - Generate a new quiz question.
- `POST /api/v1/quiz/check` - Validate answer (optional, or handled via ID matching).
