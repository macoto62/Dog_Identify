import React, { useEffect, useState } from 'react';
import { User, Activity, Heart, Info, ArrowLeft } from 'lucide-react';
import { apiClient } from '../api/client';
import type { DogBreed } from '../types';

interface StatBarProps {
    label: string;
    value: number; // 1-5
    icon: React.ReactNode;
    colorClass: string;
}

const StatBar: React.FC<StatBarProps> = ({ label, value, icon, colorClass }) => (
    <div className="mb-4">
        <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2 text-gray-700 font-medium">
                {icon}
                <span>{label}</span>
            </div>
            <span className="text-sm text-gray-500 font-bold">{value}/5</span>
        </div>
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
            <div 
                className={`h-full ${colorClass} transition-all duration-1000 ease-out`}
                style={{ width: `${(value / 5) * 100}%` }}
            />
        </div>
    </div>
);

interface DogDetailViewProps {
    breed_id: string; // If null, we might be fetching or error
    // In a real route, we'd fetch based on ID. 
    // For this demo, let's assume we pass the data or fetch it.
    // Let's implement fetch.
    onBack: () => void;
}

export const DogDetailView: React.FC<DogDetailViewProps> = ({ breed_id, onBack }) => {
    const [breed, setBreed] = useState<DogBreed | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBreed = async () => {
            try {
                const res = await apiClient.get<DogBreed>(`/breeds/${breed_id}`);
                setBreed(res.data);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        fetchBreed();
    }, [breed_id]);

    if (loading) return <div className="p-10 text-center animate-pulse">Loading Doggy Data...</div>;
    if (!breed) return <div className="p-10 text-center text-red-500">Dog not found!</div>;

    return (
        <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden animate-slide-up">
            <div className="relative h-72 sm:h-96">
                <img 
                    src={breed.image_url} 
                    alt={breed.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                         e.currentTarget.style.display = 'none';
                         e.currentTarget.parentElement?.classList.add('bg-gray-200');
                    }}
                />
                <button 
                    onClick={onBack}
                    className="absolute top-4 left-4 p-2 bg-black/40 hover:bg-black/60 text-white rounded-full backdrop-blur-md transition-colors"
                >
                    <ArrowLeft size={24} />
                </button>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-20">
                    <h1 className="text-4xl text-white font-bold">{breed.name}</h1>
                </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
                
                {/* Description */}
                <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                        <Info size={20} className="text-indigo-500" />
                        About
                    </h3>
                    <p className="text-gray-600 leading-relaxed italic">
                        "{breed.description}"
                    </p>
                </div>

                {/* Main Stats */}
                <div className="bg-gray-50 p-6 rounded-2xl">
                    <StatBar 
                        label="Energy Level" 
                        value={breed.energy_level} 
                        icon={<Activity size={18} />}
                        colorClass="bg-orange-500"
                    />
                    <StatBar 
                        label="Care Complexity" 
                        value={breed.care_complexity} 
                        icon={<User size={18} />}
                        colorClass="bg-blue-500"
                    />
                </div>

                {/* Temperament */}
                <div>
                     <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <Heart size={20} className="text-pink-500" />
                        Temperament
                    </h3>
                    <p className="text-gray-700 font-medium">
                        {breed.temperament_description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-3">
                        {/* Mock tags since we didn't add Tag implementation in backend yet fully */}
                        {breed.temperament_description.split(',').map((tag, i) => {
                            const cleanTag = tag.trim().replace(/^and\s+/i, '').replace(/\.$/, '');
                            if (!cleanTag) return null;
                            return (
                                <span key={i} className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-sm font-semibold">
                                    #{cleanTag}
                                </span>
                            );
                        })}
                    </div>
                </div>

                {/* Physical */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <div className="bg-indigo-50 p-4 rounded-xl text-center">
                        <span className="block text-indigo-400 text-xs font-bold uppercase">Height</span>
                        <span className="text-indigo-900 font-bold text-lg">
                            {breed.min_height_cm} - {breed.max_height_cm} cm
                        </span>
                    </div>
                    <div className="bg-indigo-50 p-4 rounded-xl text-center">
                        <span className="block text-indigo-400 text-xs font-bold uppercase">Weight</span>
                        <span className="text-indigo-900 font-bold text-lg">
                            {breed.min_weight_kg} - {breed.max_weight_kg} kg
                        </span>
                    </div>
                    <div className="bg-indigo-50 p-4 rounded-xl text-center col-span-2 sm:col-span-1">
                        <span className="block text-indigo-400 text-xs font-bold uppercase">Life Span</span>
                        <span className="text-indigo-900 font-bold text-lg">
                            {breed.min_life_expectancy} - {breed.max_life_expectancy} yrs
                        </span>
                    </div>
                </div>

            </div>
        </div>
    );
};
