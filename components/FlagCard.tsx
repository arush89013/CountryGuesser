import React from 'react';
import { Country, GameStatus, Question } from '../types';

interface FlagCardProps {
  question: Question;
  onAnswer: (country: Country) => void;
  status: GameStatus;
  selectedCountryCode: string | null;
}

const FlagCard: React.FC<FlagCardProps> = ({ question, onAnswer, status, selectedCountryCode }) => {
  const { correctAnswer, options } = question;
  const isAnswered = status === GameStatus.Answered;

  const getButtonClass = (option: Country): string => {
    const baseClass = 'w-full text-left p-4 rounded-lg text-white font-semibold transition-all duration-300 transform';
    if (!isAnswered) {
      return `${baseClass} bg-gray-700 hover:bg-indigo-600 hover:scale-105`;
    }

    if (option.code === correctAnswer.code) {
      return `${baseClass} bg-green-600 scale-105 shadow-lg`;
    }

    if (option.code === selectedCountryCode) {
      return `${baseClass} bg-red-600`;
    }

    return `${baseClass} bg-gray-700 opacity-60`;
  };

  return (
    <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col items-center">
      <div className="mb-6 w-52 h-36 flex items-center justify-center bg-gray-900 rounded-lg overflow-hidden shadow-inner">
         <img
            src={`https://flagcdn.com/w320/${correctAnswer.code}.png`}
            alt="Country Flag"
            className="w-full h-full object-cover"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
        {options.map((option) => (
          <button
            key={option.code}
            onClick={() => onAnswer(option)}
            disabled={isAnswered}
            className={getButtonClass(option)}
          >
            {option.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default FlagCard;
