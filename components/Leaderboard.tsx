import React, { useState, useEffect } from 'react';
import { LeaderboardEntry } from '../types';

const Leaderboard: React.FC = () => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    const updateLeaderboard = () => {
      const savedLeaderboard = localStorage.getItem('flagGuesserLeaderboard');
      if (savedLeaderboard) {
        setLeaderboard(JSON.parse(savedLeaderboard));
      }
    };
    
    updateLeaderboard();

    // Listen for changes to localStorage from other tabs/windows if needed,
    // and also update when the game ends and score is saved.
    window.addEventListener('storage', updateLeaderboard);
    // Custom event to trigger updates from within the app
    window.addEventListener('leaderboardUpdated', updateLeaderboard);

    return () => {
      window.removeEventListener('storage', updateLeaderboard);
      window.removeEventListener('leaderboardUpdated', updateLeaderboard);
    };
  }, []);

  if (leaderboard.length === 0) {
    return null; // Don't render an empty leaderboard
  }

  return (
    <div className="absolute top-4 left-4 bg-gray-800 bg-opacity-80 p-4 rounded-lg shadow-lg text-white w-64 backdrop-blur-sm">
      <h2 className="text-xl font-bold text-yellow-400 mb-3 border-b-2 border-gray-600 pb-2">Leaderboard</h2>
      <ol className="list-decimal list-inside space-y-2">
        {leaderboard.slice(0, 5).map((entry, index) => (
          <li key={`${entry.name}-${index}`} className="flex justify-between text-sm items-center">
            <span className="font-semibold truncate pr-2">
              <span className="text-gray-400 w-6 inline-block">{index + 1}.</span>
              {entry.name}
            </span>
            <span className="font-bold text-cyan-400">{entry.score}</span>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Leaderboard;
