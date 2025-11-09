import React, { useState } from 'react';
import Leaderboard from './Leaderboard';

interface StartScreenProps {
  onStart: (playerName: string) => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  const [playerName, setPlayerName] = useState('');

  const handleStartClick = () => {
    if (playerName.trim()) {
      onStart(playerName.trim());
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleStartClick();
    }
  };


  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center">
       <Leaderboard />
      <div className="text-center">
        <h1 className="text-5xl font-extrabold text-white mb-4">Flag Guesser</h1>
        <p className="text-lg text-gray-300 mb-8">How well do you know the world's flags?</p>
        <div className="flex flex-col items-center gap-4">
           <input
            type="text"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter your name"
            maxLength={15}
            className="bg-gray-700 text-white text-center text-xl font-bold py-3 px-6 rounded-lg w-80 border-2 border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            aria-label="Player name input"
          />
          <button
            onClick={handleStartClick}
            disabled={!playerName.trim()}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-lg text-xl transition-transform transform hover:scale-105 shadow-lg disabled:bg-gray-600 disabled:cursor-not-allowed disabled:transform-none"
          >
            Start Game
          </button>
        </div>
      </div>
    </div>
  );
};

export default StartScreen;
