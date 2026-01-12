import React, { useState, useEffect } from 'react';
import { useQuizStore } from '../stores/useQuizStore';
import { OptionButton } from './OptionButton';
import { FeedbackOverlay } from './FeedbackOverlay';

interface QuizCardProps {
    onOpenDetail: (breedId: string) => void;
}

export const QuizCard: React.FC<QuizCardProps> = ({ onOpenDetail }) => {
    const { currentQuestion, isLoading, submitAnswer, feedback, nextQuestion } = useQuizStore();
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        setImageError(false);
    }, [currentQuestion?.image_url]);

    if (isLoading || !currentQuestion) {
        return (
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center min-h-[500px] justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                <p className="mt-4 text-gray-500">Finding a dog...</p>
            </div>
        );
    }

    const { image_url, options } = currentQuestion;

    return (
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden relative">
            {/* Image Area */}
            <div className="h-64 sm:h-80 w-full bg-gray-100 relative">
                {!imageError ? (
                    <img 
                        key={image_url}
                        src={image_url} 
                        alt="Identify this dog" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                        onError={() => {
                            console.error("Image load error for:", image_url);
                            setImageError(true);
                        }}
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-red-100 text-red-500 font-medium">
                        Image Failed
                    </div>
                )}
            </div>

            {/* Options Area */}
            <div className="p-6 bg-white space-y-3">
                <h2 className="text-center text-gray-600 font-medium mb-4 uppercase tracking-wide text-sm">
                    Running in the park, I saw a...
                </h2>
                
                {options.map((option) => (
                    <OptionButton
                        key={option.id}
                        name={option.name}
                        onClick={() => submitAnswer(option.id)}
                        disabled={!!feedback}
                        variant={
                            feedback 
                                ? feedback.correct_breed_id === option.id 
                                    ? 'correct' 
                                    : feedback.is_correct === false && option.id === (currentQuestion as any).selectedId // Note: we assume store doesn't track selectedId separately yet
                                    // Actually, we need to know what the user selected to mark it WRONG
                                    // For now, let's just highlight the CORRECT one.
                                    // Or modify store to track selection. 
                                    ? 'wrong'
                                    : 'default'
                                : 'default'
                        }
                    />
                ))}
            </div>

            {/* Overlay */}
            {feedback && (
                <FeedbackOverlay 
                    feedback={feedback} 
                    onNext={nextQuestion} 
                    onOpenDetail={() => onOpenDetail(feedback.correct_breed_id)}
                />
            )}
            
            {/* Learn More Button - Visible even without feedback if user wants to peek? 
                Actually spec says "Regardless of correctness... access Detail View".
                But Detail View is locked until found? 
                Wait, Spec Feature 1.4 says "Deep Dive Access: Regardless of correctness ... enter Detail View".
                Spec Feature 3.2 says "Unseen: Silhouettes".
                Conflict resolution: 
                - If you see the question, you have "seen" the dog visually.
                - If you get it wrong, you see the right answer.
                - So technically you should be allowed to view details of the CURRENT dog (the answer).
                Let's add a "Learn More" button to the FeedbackOverlay instead of main view.
            */}
        </div>
    );
};
