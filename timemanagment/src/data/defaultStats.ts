import { UserStats } from '../stores/types';

export const DEFAULT_STATS: UserStats = {
  totalFocusMinutes: 0,
  totalSessions: 0,
  totalTreesPlanted: 0,
  currentStreak: 0,
  longestStreak: 0,
  lastActiveDate: '',
  coins: 50,
  xp: 0,
  level: 1,
  dailyGoalMinutes: 120,
  unlockedTrees: ['oak'],
  selectedTreeType: 'oak',
};
