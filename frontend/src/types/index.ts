export interface DogBreed {
    id: string;
    name: string;
    image_url: string;
    temperament_description: string;
    description: string;
    energy_level: number;
    care_complexity: number;
    min_height_cm: number;
    max_height_cm: number;
    min_weight_kg: number;
    max_weight_kg: number;
    min_life_expectancy: number;
    max_life_expectancy: number;
    // ... add other fields as needed
}

export interface QuizOption {
    id: string;
    name: string;
}

export interface NewQuizResponse {
    image_url: string;
    options: QuizOption[];
    question_token: string;
}

export interface CheckAnswerRequest {
    question_token: string;
    selected_breed_id: string;
}

export interface CheckAnswerResponse {
    is_correct: boolean;
    correct_breed_id: string;
    breed_name: string;
    description: string;
}
