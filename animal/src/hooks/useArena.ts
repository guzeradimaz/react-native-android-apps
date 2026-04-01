import {useReducer, useCallback} from 'react';
import {Animal, ArenaPhase, BattleResult} from '@/types';
import {arenaStats} from '@/data/arenaStats';

interface ArenaState {
  phase: ArenaPhase;
  animalA: Animal | null;
  animalB: Animal | null;
  currentStatIndex: number;
  scoreA: number;
  scoreB: number;
  revealedStats: boolean[];
}

type ArenaAction =
  | {type: 'START'}
  | {type: 'PICK_A'; animal: Animal}
  | {type: 'PICK_B'; animal: Animal}
  | {type: 'START_COMPARING'}
  | {type: 'REVEAL_STAT'}
  | {type: 'NEXT_STAT'}
  | {type: 'FINISH'}
  | {type: 'RESET'};

const initialState: ArenaState = {
  phase: 'idle',
  animalA: null,
  animalB: null,
  currentStatIndex: 0,
  scoreA: 0,
  scoreB: 0,
  revealedStats: [],
};

function arenaReducer(state: ArenaState, action: ArenaAction): ArenaState {
  switch (action.type) {
    case 'START':
      return {...initialState, phase: 'pickingA'};
    case 'PICK_A':
      return {...state, animalA: action.animal, phase: 'pickingB'};
    case 'PICK_B':
      return {...state, animalB: action.animal, phase: 'vsReveal'};
    case 'START_COMPARING':
      return {
        ...state,
        phase: 'comparing',
        currentStatIndex: 0,
        scoreA: 0,
        scoreB: 0,
        revealedStats: arenaStats.map(() => false),
      };
    case 'REVEAL_STAT': {
      if (!state.animalA || !state.animalB) return state;
      const stat = arenaStats[state.currentStatIndex];
      const valA = state.animalA.stats[stat.key];
      const valB = state.animalB.stats[stat.key];
      const newScoreA = state.scoreA + (valA > valB ? 1 : 0);
      const newScoreB = state.scoreB + (valB > valA ? 1 : 0);
      const newRevealed = [...state.revealedStats];
      newRevealed[state.currentStatIndex] = true;
      return {
        ...state,
        scoreA: newScoreA,
        scoreB: newScoreB,
        revealedStats: newRevealed,
      };
    }
    case 'NEXT_STAT': {
      const nextIndex = state.currentStatIndex + 1;
      if (nextIndex >= arenaStats.length) {
        return {...state, phase: 'winner'};
      }
      return {...state, currentStatIndex: nextIndex};
    }
    case 'FINISH':
      return {...state, phase: 'winner'};
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

export function useArena() {
  const [state, dispatch] = useReducer(arenaReducer, initialState);

  const startBattle = useCallback(() => dispatch({type: 'START'}), []);
  const pickAnimalA = useCallback(
    (animal: Animal) => dispatch({type: 'PICK_A', animal}),
    [],
  );
  const pickAnimalB = useCallback(
    (animal: Animal) => dispatch({type: 'PICK_B', animal}),
    [],
  );
  const startComparing = useCallback(
    () => dispatch({type: 'START_COMPARING'}),
    [],
  );
  const revealStat = useCallback(() => dispatch({type: 'REVEAL_STAT'}), []);
  const nextStat = useCallback(() => dispatch({type: 'NEXT_STAT'}), []);
  const reset = useCallback(() => dispatch({type: 'RESET'}), []);

  const getWinner = useCallback((): 'A' | 'B' | 'tie' => {
    if (state.scoreA > state.scoreB) return 'A';
    if (state.scoreB > state.scoreA) return 'B';
    return 'tie';
  }, [state.scoreA, state.scoreB]);

  const getBattleResult = useCallback((): BattleResult | null => {
    if (!state.animalA || !state.animalB) return null;
    const winner = getWinner();
    return {
      id: `${Date.now()}`,
      animalAId: state.animalA.id,
      animalBId: state.animalB.id,
      winnerId:
        winner === 'tie'
          ? 'tie'
          : winner === 'A'
          ? state.animalA.id
          : state.animalB.id,
      scoreA: state.scoreA,
      scoreB: state.scoreB,
      timestamp: Date.now(),
    };
  }, [state, getWinner]);

  return {
    ...state,
    startBattle,
    pickAnimalA,
    pickAnimalB,
    startComparing,
    revealStat,
    nextStat,
    reset,
    getWinner,
    getBattleResult,
  };
}
