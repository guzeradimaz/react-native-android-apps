import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Achievement, DailyLog, TreeType, UserStats } from './types';
import { DEFAULT_STATS } from '../data/defaultStats';
import { ACHIEVEMENTS } from '../data/achievements';
import { SEED_STATS, SEED_DAILY_LOGS, SEED_ACHIEVEMENTS } from '../data/seedData';
import { calculateLevel } from '../utils/levels';
import { getTodayDate, checkAndUpdateStreak } from '../utils/streaks';
import { STREAK_MILESTONE_REWARDS, DAILY_GOAL_REWARD } from '../utils/coins';

interface UserStore {
  stats: UserStats;
  achievements: Achievement[];
  dailyLogs: DailyLog[];

  addXP: (amount: number) => void;
  addCoins: (amount: number) => void;
  spendCoins: (amount: number) => boolean;
  unlockTree: (type: TreeType, cost: number) => boolean;
  selectTree: (type: TreeType) => void;
  updateStreak: () => { isNewDay: boolean; milestoneReward: number };
  updateDailyLog: (focusMinutes: number) => boolean;
  setDailyGoal: (minutes: number) => void;
  recordSession: (focusMinutes: number) => void;
  recordTreePlanted: () => void;
  addAchievements: (newAchievements: Achievement[]) => number;
  getInitializedAchievements: () => Achievement[];
}

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      stats: SEED_STATS,
      achievements: SEED_ACHIEVEMENTS,
      dailyLogs: SEED_DAILY_LOGS,

      addXP: (amount) => {
        set(state => {
          const newXP = state.stats.xp + amount;
          const newLevel = calculateLevel(newXP);
          return {
            stats: { ...state.stats, xp: newXP, level: newLevel },
          };
        });
      },

      addCoins: (amount) => {
        set(state => ({
          stats: { ...state.stats, coins: state.stats.coins + amount },
        }));
      },

      spendCoins: (amount) => {
        const { coins } = get().stats;
        if (coins < amount) return false;
        set(state => ({
          stats: { ...state.stats, coins: state.stats.coins - amount },
        }));
        return true;
      },

      unlockTree: (type, cost) => {
        const state = get();
        if (state.stats.unlockedTrees.includes(type)) return false;
        if (state.stats.coins < cost) return false;

        set(s => ({
          stats: {
            ...s.stats,
            coins: s.stats.coins - cost,
            unlockedTrees: [...s.stats.unlockedTrees, type],
          },
        }));
        return true;
      },

      selectTree: (type) => {
        set(state => ({
          stats: { ...state.stats, selectedTreeType: type },
        }));
      },

      updateStreak: () => {
        const { lastActiveDate, currentStreak } = get().stats;
        const { newStreak, isNewDay } = checkAndUpdateStreak(lastActiveDate, currentStreak);

        let milestoneReward = 0;
        if (isNewDay && STREAK_MILESTONE_REWARDS[newStreak]) {
          milestoneReward = STREAK_MILESTONE_REWARDS[newStreak];
        }

        set(state => ({
          stats: {
            ...state.stats,
            currentStreak: newStreak,
            longestStreak: Math.max(state.stats.longestStreak, newStreak),
            lastActiveDate: getTodayDate(),
            coins: state.stats.coins + milestoneReward,
          },
        }));

        return { isNewDay, milestoneReward };
      },

      updateDailyLog: (focusMinutes) => {
        const today = getTodayDate();
        let goalJustMet = false;

        set(state => {
          const existingIndex = state.dailyLogs.findIndex(l => l.date === today);
          const logs = [...state.dailyLogs];

          if (existingIndex >= 0) {
            const existing = logs[existingIndex];
            const newMinutes = existing.focusMinutes + focusMinutes;
            const wasGoalMet = existing.goalMet;
            const isGoalMet = newMinutes >= state.stats.dailyGoalMinutes;
            goalJustMet = !wasGoalMet && isGoalMet;

            logs[existingIndex] = {
              ...existing,
              focusMinutes: newMinutes,
              sessionsCompleted: existing.sessionsCompleted + 1,
              goalMet: isGoalMet,
            };
          } else {
            const isGoalMet = focusMinutes >= state.stats.dailyGoalMinutes;
            goalJustMet = isGoalMet;
            logs.push({
              date: today,
              focusMinutes,
              sessionsCompleted: 1,
              goalMet: isGoalMet,
            });
          }

          return {
            dailyLogs: logs,
            stats: goalJustMet
              ? { ...state.stats, coins: state.stats.coins + DAILY_GOAL_REWARD }
              : state.stats,
          };
        });

        return goalJustMet;
      },

      setDailyGoal: (minutes) => {
        set(state => ({
          stats: { ...state.stats, dailyGoalMinutes: minutes },
        }));
      },

      recordSession: (focusMinutes) => {
        set(state => ({
          stats: {
            ...state.stats,
            totalFocusMinutes: state.stats.totalFocusMinutes + focusMinutes,
            totalSessions: state.stats.totalSessions + 1,
          },
        }));
      },

      recordTreePlanted: () => {
        set(state => ({
          stats: {
            ...state.stats,
            totalTreesPlanted: state.stats.totalTreesPlanted + 1,
          },
        }));
      },

      addAchievements: (newAchievements) => {
        if (newAchievements.length === 0) return 0;

        let totalCoins = 0;
        let totalXP = 0;

        for (const a of newAchievements) {
          totalCoins += a.coinReward;
          totalXP += a.xpReward;
        }

        set(state => {
          const newXP = state.stats.xp + totalXP;
          return {
            achievements: [...state.achievements, ...newAchievements],
            stats: {
              ...state.stats,
              coins: state.stats.coins + totalCoins,
              xp: newXP,
              level: calculateLevel(newXP),
            },
          };
        });

        return newAchievements.length;
      },

      getInitializedAchievements: () => {
        const unlocked = get().achievements;
        const unlockedIds = new Set(unlocked.map(a => a.id));

        return ACHIEVEMENTS.map(a => {
          const found = unlocked.find(u => u.id === a.id);
          if (found) return found;
          return { ...a, unlockedAt: undefined };
        });
      },
    }),
    {
      name: 'user-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        stats: state.stats,
        achievements: state.achievements,
        dailyLogs: state.dailyLogs,
      }),
    },
  ),
);
