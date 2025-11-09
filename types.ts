export interface Country {
  name: string;
  code: string;
}

export interface Question {
  correctAnswer: Country;
  options: Country[];
}

export enum GameStatus {
  Start,
  Playing,
  Answered,
  GameOver,
}

export interface LeaderboardEntry {
  name: string;
  score: number;
}
