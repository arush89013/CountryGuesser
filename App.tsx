import React, { useState, useEffect, useCallback } from 'react';
import { Country, GameStatus, Question, LeaderboardEntry } from './types';
import { COUNTRIES } from './data/countries';
import StartScreen from './components/StartScreen';
import GameHeader from './components/GameHeader';
import FlagCard from './components/FlagCard';
import GameOverScreen from './components/GameOverScreen';

const INITIAL_TIMER_DURATION = 4000; // 4 seconds in ms
const MIN_TIMER_DURATION = 2000; // 2 seconds in ms
const TIMER_DECREMENT = 250; // 0.25 seconds in ms
const DIFFICULTY_INCREASE_INTERVAL = 5; // Increase difficulty every 5 points
const OPTIONS_COUNT = 4;
const TIMER_UPDATE_INTERVAL = 50; // ms for smooth animation

const App: React.FC = () => {
  const [status, setStatus] = useState<GameStatus>(GameStatus.Start);
  const [score, setScore] = useState(0);
  const [question, setQuestion] = useState<Question | null>(null);
  const [selectedCountryCode, setSelectedCountryCode] = useState<string | null>(
    null
  );
  const [timeLeft, setTimeLeft] = useState(INITIAL_TIMER_DURATION);
  const [currentTimerDuration, setCurrentTimerDuration] = useState(
    INITIAL_TIMER_DURATION
  );
  const [usedCountryCodes, setUsedCountryCodes] = useState<Set<string>>(
    new Set()
  );
  const [playerName, setPlayerName] = useState<string>('');

  const shuffleArray = <T,>(array: T[]): T[] => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  const generateNewQuestion = useCallback(() => {
    let availableCountries = COUNTRIES.filter(
      (c) => !usedCountryCodes.has(c.code)
    );
    let baseUsedCodes = usedCountryCodes;

    if (availableCountries.length < OPTIONS_COUNT) {
      availableCountries = COUNTRIES;
      baseUsedCodes = new Set<string>();
    }

    const shuffledAvailable = shuffleArray(availableCountries);
    const correctAnswer = shuffledAvailable[0];
    const incorrectOptions = shuffledAvailable.slice(1, OPTIONS_COUNT);
    const options = shuffleArray([correctAnswer, ...incorrectOptions]);

    const newQuestion = { correctAnswer, options };
    const newUsedCodes = new Set(baseUsedCodes).add(
      newQuestion.correctAnswer.code
    );

    return { newQuestion, newUsedCodes };
  }, [usedCountryCodes]);

  const saveScoreToLeaderboard = useCallback((name: string, newScore: number) => {
    if (!name.trim() || newScore < 0) return;

    try {
      const leaderboardStr = localStorage.getItem('flagGuesserLeaderboard');
      const leaderboard: LeaderboardEntry[] = leaderboardStr
        ? JSON.parse(leaderboardStr)
        : [];

      const playerIndex = leaderboard.findIndex(
        (entry) => entry.name.toLowerCase() === name.trim().toLowerCase()
      );

      if (playerIndex > -1) {
        if (newScore > leaderboard[playerIndex].score) {
          leaderboard[playerIndex].score = newScore;
        }
      } else {
        leaderboard.push({ name: name.trim(), score: newScore });
      }

      leaderboard.sort((a, b) => b.score - a.score);

      const trimmedLeaderboard = leaderboard.slice(0, 10);

      localStorage.setItem(
        'flagGuesserLeaderboard',
        JSON.stringify(trimmedLeaderboard)
      );
      // Dispatch event to notify leaderboard component of update
      window.dispatchEvent(new CustomEvent('leaderboardUpdated'));
    } catch (error) {
      console.error('Failed to save to leaderboard:', error);
    }
  }, []);

  const handleStart = (name: string) => {
    setPlayerName(name);
    setScore(0);
    const initialDuration = INITIAL_TIMER_DURATION;
    setCurrentTimerDuration(initialDuration);

    const shuffled = shuffleArray(COUNTRIES);
    const correctAnswer = shuffled[0];
    const incorrectOptions = shuffled.slice(1, OPTIONS_COUNT);
    const options = shuffleArray([correctAnswer, ...incorrectOptions]);
    setQuestion({ correctAnswer, options });
    setUsedCountryCodes(new Set([correctAnswer.code]));

    setTimeLeft(initialDuration);
    setSelectedCountryCode(null);
    setStatus(GameStatus.Playing);
  };

  const handleAnswer = useCallback(
    (country: Country | null) => {
      if (status !== GameStatus.Playing) return;

      setStatus(GameStatus.Answered);
      setSelectedCountryCode(country?.code ?? null);

      if (country?.code === question?.correctAnswer.code) {
        // Correct answer
        const newScore = score + 1;
        setScore(newScore);

        let newDuration = currentTimerDuration;
        if (newScore > 0 && newScore % DIFFICULTY_INCREASE_INTERVAL === 0) {
          newDuration = Math.max(
            MIN_TIMER_DURATION,
            currentTimerDuration - TIMER_DECREMENT
          );
          setCurrentTimerDuration(newDuration);
        }

        setTimeout(() => {
          const { newQuestion, newUsedCodes } = generateNewQuestion();
          setQuestion(newQuestion);
          setUsedCountryCodes(newUsedCodes);
          setTimeLeft(newDuration);
          setStatus(GameStatus.Playing);
        }, 1500);
      } else {
        // Incorrect answer, game over
        saveScoreToLeaderboard(playerName, score);
        setTimeout(() => {
          setStatus(GameStatus.GameOver);
        }, 1500);
      }
    },
    [
      status,
      question,
      generateNewQuestion,
      score,
      currentTimerDuration,
      playerName,
      saveScoreToLeaderboard,
    ]
  );

  useEffect(() => {
    if (status !== GameStatus.Playing) {
      return;
    }
    if (timeLeft <= 0) {
      saveScoreToLeaderboard(playerName, score);
      setStatus(GameStatus.GameOver);
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft((prev) => prev - TIMER_UPDATE_INTERVAL);
    }, TIMER_UPDATE_INTERVAL);

    return () => clearInterval(timerId);
  }, [status, timeLeft, playerName, score, saveScoreToLeaderboard]);

  const handleRestart = () => {
    setStatus(GameStatus.Start);
    setPlayerName('');
    setUsedCountryCodes(new Set());
    setQuestion(null);
  };

  const renderContent = () => {
    switch (status) {
      case GameStatus.Start:
        return <StartScreen onStart={handleStart} />;
      case GameStatus.GameOver:
        return <GameOverScreen score={score} onRestart={handleRestart} />;
      case GameStatus.Playing:
      case GameStatus.Answered:
        if (!question) return null;
        return (
          <div className="w-full max-w-2xl flex flex-col items-center space-y-6">
            <GameHeader
              score={score}
              timerDuration={currentTimerDuration}
              timeLeft={timeLeft}
            />
            <FlagCard
              question={question}
              onAnswer={handleAnswer}
              status={status}
              selectedCountryCode={selectedCountryCode}
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
      {renderContent()}
    </div>
  );
};

export default App;
