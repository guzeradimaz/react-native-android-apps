import React, {createContext, useEffect, useReducer} from 'react';
import {AppAction, AppState, initialState} from './types';
import {loadState, saveState} from '../utils/storage';
import {checkAchievements} from '../data/achievements';

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'GAME_OVER': {
      const newStats = {
        ...state.stats,
        gamesPlayed: state.stats.gamesPlayed + 1,
        bestScore: Math.max(state.stats.bestScore, action.score),
        totalDistance: state.stats.totalDistance + action.score,
        totalObstaclesPassed:
          state.stats.totalObstaclesPassed + action.obstaclesPassed,
      };
      const newAchievements = checkAchievements(newStats, state.achievements);
      return {...state, stats: newStats, achievements: newAchievements};
    }
    case 'QUIZ_COMPLETE': {
      const newStats = {
        ...state.stats,
        quizGamesPlayed: state.stats.quizGamesPlayed + 1,
        quizBestScore: Math.max(state.stats.quizBestScore, action.score),
        quizBestStreak: Math.max(state.stats.quizBestStreak, action.streak),
      };
      const newAchievements = checkAchievements(newStats, state.achievements);
      return {...state, stats: newStats, achievements: newAchievements};
    }
    case 'TOGGLE_DARK_MODE':
      return {
        ...state,
        settings: {...state.settings, darkMode: !state.settings.darkMode},
      };
    case 'TOGGLE_SOUND':
      return {
        ...state,
        settings: {
          ...state.settings,
          soundEnabled: !state.settings.soundEnabled,
        },
      };
    case 'RESET_STATS':
      return {...state, stats: initialState.stats, achievements: {}};
    case 'LOAD_STATE':
      return action.state;
    case 'UNLOCK_ACHIEVEMENT':
      return {
        ...state,
        achievements: {...state.achievements, [action.id]: true},
      };
    default:
      return state;
  }
}

export const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}>({state: initialState, dispatch: () => {}});

export function AppProvider({children}: {children: React.ReactNode}) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    loadState<AppState>().then(saved => {
      if (saved) {
        dispatch({type: 'LOAD_STATE', state: saved});
      }
    });
  }, []);

  useEffect(() => {
    saveState(state);
  }, [state]);

  return (
    <AppContext.Provider value={{state, dispatch}}>
      {children}
    </AppContext.Provider>
  );
}
