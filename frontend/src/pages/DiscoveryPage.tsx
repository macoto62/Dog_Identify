import React, { useEffect, useState } from 'react';
import { apiClient } from '../api/client';
import type { DogBreed } from '../types';
import { useProgressStore } from '../stores/useProgressStore';
import { Lock } from 'lucide-react';

interface DiscoveryPageProps {
    onOpenDetail: (id: string) => void;
    onBack: () => void;
}

export const DiscoveryPage: React.FC<DiscoveryPageProps> = ({ onOpenDetail, onBack }) => {
    const [breeds, setBreeds] = useState<DogBreed[]>([]);
    const [loading, setLoading] = useState(true);
    const { isUnlocked, unlockedBreeds } = useProgressStore();

    useEffect(() => {
        const loadBreeds = async () => {
            try {
                const res = await apiClient.get<DogBreed[]>('/breeds');
                setBreeds(res.data);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        loadBreeds();
    }, []);

    const progress = Math.round((unlockedBreeds.length / (breeds.length || 1)) * 100);

    return (
        <div className="max-w-4xl mx-auto p-4 animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between mb-8 text-white">
                <button 
                    onClick={onBack}
                    className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg font-medium transition-colors"
                >
                    &larr; Back to Game
                </button>
                <div className="text-right">
                    <p className="text-sm opacity-80 uppercase tracking-widest font-bold">Collection</p>
                    <h2 className="text-3xl font-black">{unlockedBreeds.length} / {breeds.length}</h2>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-black/20 h-4 rounded-full mb-8 overflow-hidden backdrop-blur-sm">
                <div 
                    className="h-full bg-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.6)] transition-all duration-1000"
                    style={{ width: `${progress}%` }}
                />
            </div>

            {/* Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {breeds.map((breed) => {
                    const unlocked = isUnlocked(breed.id);
                    return (
                        <div 
                            key={breed.id}
                            onClick={() => unlocked && onOpenDetail(breed.id)}
                            className={`
                                relative aspect-square rounded-2xl overflow-hidden shadow-lg transition-transform duration-300
                                ${unlocked ? 'cursor-pointer hover:scale-105 bg-white' : 'bg-gray-800 opacity-60'}
                            `}
                        >
                            {unlocked ? (
                                <img 
                                    src={breed.image_url} 
                                    alt={breed.name} 
                                    className="w-full h-full object-cover"
                                    referrerPolicy="no-referrer"
                                />
                            ) : (
                                <div className="w-full h-full flex flex-col items-center justify-center text-white/20">
                                    <Lock size={32} className="mb-2" />
                                    <span className="text-xs font-bold uppercase">Locked</span>
                                </div>
                            )}

                            {/* Label Overlay */}
                            <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                                <p className={`text-sm font-bold truncate ${unlocked ? 'text-white' : 'text-gray-500'}`}>
                                    {unlocked ? breed.name : '???'}
                                </p>
                            </div>
                            
                            {/* New Badge (Optional - simplified logic) */}
                            {unlocked && (
                                <div className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 text-[10px] font-black px-2 py-0.5 rounded-full shadow-sm">
                                    FOUND
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
            
            {loading && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 absolute inset-0 pt-[160px] px-4 pointer-events-none">
                    {[1,2,3,4,5,6,7,8].map(i => (
                        <div key={i} className="aspect-square bg-white/10 rounded-2xl animate-pulse" />
                    ))}
                </div>
            )}
        </div>
    );
};
