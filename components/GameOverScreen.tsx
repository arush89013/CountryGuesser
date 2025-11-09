import React from 'react';

interface GameOverScreenProps {
  score: number;
  onRestart: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ score, onRestart }) => {
  return (
    <div className="text-center bg-gray-800 p-8 rounded-2xl shadow-2xl w-full max-w-md">
      <h1 className="text-5xl font-extrabold text-red-500 mb-4">Game Over</h1>
      <p className="text-2xl text-gray-300 mb-2">Your final score is:</p>
      <p className="text-6xl font-bold text-yellow-400 mb-8">{score}</p>
      <button
        onClick={onRestart}
        className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-lg text-xl transition-transform transform hover:scale-105 shadow-lg"
      >
        Try Again
      </button>
    </div>
  );
};

export default GameOverScreen;
