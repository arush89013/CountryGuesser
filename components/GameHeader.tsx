import React from 'react';

interface TimerBarProps {
  duration: number;
  timeLeft: number;
}

const TimerBar: React.FC<TimerBarProps> = ({ duration, timeLeft }) => {
  const progress = duration > 0 ? (timeLeft / duration) * 100 : 0;
  const barColor =
    progress > 50 ? 'bg-green-500' : progress > 25 ? 'bg-yellow-500' : 'bg-red-500';

  return (
    <div className="w-full bg-gray-700 rounded-full h-4 mb-4 overflow-hidden">
      <div
        className={`h-4 rounded-full transition-all duration-100 ease-linear ${barColor}`}
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
};


interface GameHeaderProps {
  score: number;
  timerDuration: number;
  timeLeft: number;
}

const GameHeader: React.FC<GameHeaderProps> = ({ score, timerDuration, timeLeft }) => {
    const displayTime = Math.ceil(timeLeft / 1000);
    return (
        <div className="w-full max-w-2xl">
             <div className="flex justify-between items-center mb-4 px-2">
                <div className="text-2xl font-bold text-white">
                    Score: <span className="text-yellow-400">{score}</span>
                </div>
                <div className="text-2xl font-bold text-white">
                    Time: <span className="text-cyan-400">{displayTime > 0 ? displayTime : 0}s</span>
                </div>
            </div>
            <TimerBar duration={timerDuration} timeLeft={timeLeft} />
        </div>
    );
};


export default GameHeader;
