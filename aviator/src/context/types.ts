export interface AppState {
  settings: {
    darkMode: boolean;
    soundEnabled: boolean;
  };
  stats: {
    gamesPlayed: number;
    bestScore: number;
    totalDistance: number;
    totalObstaclesPassed: number;
    quizGamesPlayed: number;
    quizBestScore: number;
    quizBestStreak: number;
  };
  achievements: Record<string, boolean>;
}

export type AppAction =
  | {type: 'GAME_OVER'; score: number; obstaclesPassed: number}
  | {type: 'QUIZ_COMPLETE'; score: number; streak: number}
  | {type: 'TOGGLE_DARK_MODE'}
  | {type: 'TOGGLE_SOUND'}
  | {type: 'RESET_STATS'}
  | {type: 'LOAD_STATE'; state: AppState}
  | {type: 'UNLOCK_ACHIEVEMENT'; id: string};

export const initialState: AppState = {
  settings: {
    darkMode: true,
    soundEnabled: true,
  },
  stats: {
    gamesPlayed: 0,
    bestScore: 0,
    totalDistance: 0,
    totalObstaclesPassed: 0,
    quizGamesPlayed: 0,
    quizBestScore: 0,
    quizBestStreak: 0,
  },
  achievements: {},
};
