import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Tree, TreeType, TreeGrowthStage } from './types';
import { SEED_TREES } from '../data/seedData';

interface ForestStore {
  trees: Tree[];

  plantTree: (id: string, sessionId: string, taskId: string, type: TreeType) => void;
  updateTreeGrowth: (id: string, progress: number) => void;
  completeTree: (id: string) => void;
  witherTree: (id: string, completionPercentage: number) => void;
  getTodayTrees: () => Tree[];
  getAliveTreeCount: () => number;
}

const getGrowthStage = (progress: number): TreeGrowthStage => {
  if (progress <= 0) return 'seed';
  if (progress <= 0.25) return 'sprout';
  if (progress <= 0.5) return 'sapling';
  if (progress <= 0.75) return 'young';
  return 'mature';
};

export const useForestStore = create<ForestStore>()(
  persist(
    (set, get) => ({
      trees: SEED_TREES,

      plantTree: (id, sessionId, taskId, type) => {
        const tree: Tree = {
          id,
          sessionId,
          taskId,
          type,
          growthStage: 'seed',
          health: 100,
          plantedAt: Date.now(),
        };
        set(state => ({ trees: [...state.trees, tree] }));
      },

      updateTreeGrowth: (id, progress) => {
        set(state => ({
          trees: state.trees.map(t =>
            t.id === id
              ? { ...t, growthStage: getGrowthStage(progress), health: Math.round(progress * 100) }
              : t,
          ),
        }));
      },

      completeTree: (id) => {
        set(state => ({
          trees: state.trees.map(t =>
            t.id === id
              ? { ...t, growthStage: 'mature' as const, health: 100, completedAt: Date.now() }
              : t,
          ),
        }));
      },

      witherTree: (id, completionPercentage) => {
        const stage: TreeGrowthStage = completionPercentage < 25 ? 'dead' : 'withered';
        set(state => ({
          trees: state.trees.map(t =>
            t.id === id
              ? { ...t, growthStage: stage, health: 0, completedAt: Date.now() }
              : t,
          ),
        }));
      },

      getTodayTrees: () => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const todayStart = today.getTime();
        return get().trees.filter(t => t.plantedAt >= todayStart);
      },

      getAliveTreeCount: () => {
        return get().trees.filter(t => t.growthStage !== 'dead' && t.growthStage !== 'withered').length;
      },
    }),
    {
      name: 'forest-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ trees: state.trees }),
    },
  ),
);
