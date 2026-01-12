import React from 'react';
import type { CheckAnswerResponse } from '../types';

interface FeedbackOverlayProps {
    feedback: CheckAnswerResponse;
    onNext: () => void;
    onOpenDetail: () => void;
}

export const FeedbackOverlay: React.FC<FeedbackOverlayProps> = ({ feedback, onNext, onOpenDetail }) => {
    return (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 backdrop-blur-sm rounded-2xl z-10 animate-fade-in p-6 text-center">
            <div className={`p-6 rounded-full mb-4 shadow-lg ${feedback.is_correct ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                {feedback.is_correct ? (
                    <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                ) : (
                    <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                )}
            </div>
            
            <h2 className="text-3xl font-bold text-white mb-2">
                {feedback.is_correct ? 'Correct!' : 'Oops!'}
            </h2>
            
            <p className="text-xl text-white/90 mb-1">
                It's a <span className="font-bold">{feedback.breed_name}</span>
            </p>
            
            <p className="text-white/80 mb-6 max-w-sm italic">
                "{feedback.description}"
            </p>

            <div className="flex gap-4">
                 <button
                    onClick={onOpenDetail}
                    className="px-6 py-3 bg-white/20 text-white font-bold rounded-full hover:bg-white/30 transition-colors border border-white/40"
                    title="View Details"
                >
                    Details
                </button>
                <button
                    onClick={onNext}
                    className="px-8 py-3 bg-white text-indigo-600 font-bold rounded-full hover:bg-indigo-50 transition-colors shadow-lg"
                >
                    Next Question
                </button>
            </div>
        </div>
    );
};
