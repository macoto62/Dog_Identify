import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ProgressState {
    unlockedBreeds: string[]; // List of breed IDs
    unlockBreed: (breedId: string) => void;
    isUnlocked: (breedId: string) => boolean;
}

export const useProgressStore = create<ProgressState>()(
    persist(
        (set, get) => ({
            unlockedBreeds: [],
            unlockBreed: (breedId) => {
                const { unlockedBreeds } = get();
                if (!unlockedBreeds.includes(breedId)) {
                    set({ unlockedBreeds: [...unlockedBreeds, breedId] });
                }
            },
            isUnlocked: (breedId) => {
                return get().unlockedBreeds.includes(breedId);
            }
        }),
        {
            name: 'paw-identify-progress',
        }
    )
);
