import React from 'react';

interface OptionButtonProps {
    name: string;
    onClick: () => void;
    disabled?: boolean;
    variant?: 'default' | 'correct' | 'wrong';
}

export const OptionButton: React.FC<OptionButtonProps> = ({ name, onClick, disabled, variant = 'default' }) => {
    let bgClass = 'bg-white hover:bg-gray-100 text-gray-800 border-gray-200';
    if (variant === 'correct') bgClass = 'bg-green-500 text-white border-green-600 hover:bg-green-600';
    if (variant === 'wrong') bgClass = 'bg-red-500 text-white border-red-600 hover:bg-red-600';

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`w-full p-4 mb-2 text-lg font-semibold border-2 rounded-xl transition-all duration-200 ${bgClass} shadow-sm active:scale-98`}
        >
            {name}
        </button>
    );
};
