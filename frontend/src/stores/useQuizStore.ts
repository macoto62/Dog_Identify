import { create } from 'zustand';
import { apiClient } from '../api/client';
import type { NewQuizResponse, CheckAnswerResponse } from '../types';
import { useProgressStore } from './useProgressStore';

interface QuizState {
    currentQuestion: NewQuizResponse | null;
    isLoading: boolean;
    feedback: CheckAnswerResponse | null;
    
    fetchQuestion: () => Promise<void>;
    submitAnswer: (selectedId: string) => Promise<void>;
    nextQuestion: () => void;
}

export const useQuizStore = create<QuizState>((set, get) => ({
    currentQuestion: null,
    isLoading: false,
    feedback: null,

    fetchQuestion: async () => {
        set({ isLoading: true, feedback: null });
        try {
            const response = await apiClient.get<NewQuizResponse>('/quiz/new');
            set({ currentQuestion: response.data, isLoading: false });
        } catch (error) {
            console.error('Failed to fetch question:', error);
            set({ isLoading: false });
        }
    },

    submitAnswer: async (selectedId: string) => {
        const { currentQuestion } = get();
        if (!currentQuestion) return;

        try {
            const response = await apiClient.post<CheckAnswerResponse>('/quiz/check', {
                question_token: currentQuestion.question_token,
                selected_breed_id: selectedId,
            });
            
            const feedback = response.data;
            set({ feedback });

            if (feedback.is_correct) {
                // Unlock the breed in progress store
                useProgressStore.getState().unlockBreed(feedback.correct_breed_id);
            }
        } catch (error) {
            console.error('Failed to submit answer:', error);
        }
    },

    nextQuestion: () => {
        get().fetchQuestion();
    }
}));
