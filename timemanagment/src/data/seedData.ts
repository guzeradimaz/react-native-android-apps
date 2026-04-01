import { Task, FocusSession, Tree, UserStats, DailyLog, Achievement } from '../stores/types';
import { generateId } from '../utils/id';
import { format, subDays } from 'date-fns';
import { ACHIEVEMENTS } from './achievements';

const now = Date.now();
const day = 24 * 60 * 60 * 1000;

// Generate IDs
const ids = {
  task1: generateId(), task2: generateId(), task3: generateId(),
  task4: generateId(), task5: generateId(), task6: generateId(),
  s1: generateId(), s2: generateId(), s3: generateId(),
  s4: generateId(), s5: generateId(), s6: generateId(),
  s7: generateId(), s8: generateId(),
  t1: generateId(), t2: generateId(), t3: generateId(),
  t4: generateId(), t5: generateId(), t6: generateId(),
  t7: generateId(), t8: generateId(),
};

export const SEED_TASKS: Task[] = [
  {
    id: ids.task1, title: 'Read React Native docs', estimatedMinutes: 45,
    focusedMinutes: 45, category: 'study', priority: 2, status: 'completed',
    createdAt: now - 6 * day, completedAt: now - 5 * day,
    sessions: [ids.s1, ids.s2],
  },
  {
    id: ids.task2, title: 'Design app wireframes', estimatedMinutes: 60,
    focusedMinutes: 60, category: 'creative', priority: 1, status: 'completed',
    createdAt: now - 5 * day, completedAt: now - 4 * day,
    sessions: [ids.s3],
  },
  {
    id: ids.task3, title: 'Build navigation system', estimatedMinutes: 90,
    focusedMinutes: 90, category: 'work', priority: 3, status: 'completed',
    createdAt: now - 4 * day, completedAt: now - 3 * day,
    sessions: [ids.s4, ids.s5],
  },
  {
    id: ids.task4, title: 'Write unit tests', estimatedMinutes: 30,
    focusedMinutes: 12, category: 'work', priority: 2, status: 'active',
    createdAt: now - 2 * day,
    sessions: [ids.s6],
  },
  {
    id: ids.task5, title: 'Morning meditation', estimatedMinutes: 15,
    focusedMinutes: 15, category: 'health', priority: 1, status: 'completed',
    createdAt: now - 1 * day, completedAt: now - 1 * day,
    sessions: [ids.s7],
  },
  {
    id: ids.task6, title: 'Prepare presentation', estimatedMinutes: 45,
    focusedMinutes: 0, category: 'work', priority: 3, status: 'active',
    createdAt: now - 1 * day,
    sessions: [],
  },
];

export const SEED_SESSIONS: FocusSession[] = [
  { id: ids.s1, taskId: ids.task1, treeType: 'oak', plannedMinutes: 25, actualMinutes: 25, startedAt: now - 6 * day, endedAt: now - 6 * day + 25 * 60000, status: 'completed', completionPercentage: 100, treeId: ids.t1 },
  { id: ids.s2, taskId: ids.task1, treeType: 'oak', plannedMinutes: 25, actualMinutes: 20, startedAt: now - 5.5 * day, endedAt: now - 5.5 * day + 20 * 60000, status: 'completed', completionPercentage: 80, treeId: ids.t2 },
  { id: ids.s3, taskId: ids.task2, treeType: 'oak', plannedMinutes: 60, actualMinutes: 60, startedAt: now - 4 * day, endedAt: now - 4 * day + 60 * 60000, status: 'completed', completionPercentage: 100, treeId: ids.t3 },
  { id: ids.s4, taskId: ids.task3, treeType: 'pine', plannedMinutes: 45, actualMinutes: 45, startedAt: now - 3 * day, endedAt: now - 3 * day + 45 * 60000, status: 'completed', completionPercentage: 100, treeId: ids.t4 },
  { id: ids.s5, taskId: ids.task3, treeType: 'pine', plannedMinutes: 45, actualMinutes: 45, startedAt: now - 3 * day + 2 * 60 * 60000, endedAt: now - 3 * day + 2 * 60 * 60000 + 45 * 60000, status: 'completed', completionPercentage: 100, treeId: ids.t5 },
  { id: ids.s6, taskId: ids.task4, treeType: 'oak', plannedMinutes: 30, actualMinutes: 12, startedAt: now - 2 * day, endedAt: now - 2 * day + 12 * 60000, status: 'abandoned', completionPercentage: 40, treeId: ids.t6 },
  { id: ids.s7, taskId: ids.task5, treeType: 'oak', plannedMinutes: 15, actualMinutes: 15, startedAt: now - 1 * day, endedAt: now - 1 * day + 15 * 60000, status: 'completed', completionPercentage: 100, treeId: ids.t7 },
];

export const SEED_TREES: Tree[] = [
  { id: ids.t1, sessionId: ids.s1, taskId: ids.task1, type: 'oak', growthStage: 'mature', health: 100, plantedAt: now - 6 * day, completedAt: now - 6 * day + 25 * 60000 },
  { id: ids.t2, sessionId: ids.s2, taskId: ids.task1, type: 'oak', growthStage: 'young', health: 80, plantedAt: now - 5.5 * day, completedAt: now - 5.5 * day + 20 * 60000 },
  { id: ids.t3, sessionId: ids.s3, taskId: ids.task2, type: 'oak', growthStage: 'mature', health: 100, plantedAt: now - 4 * day, completedAt: now - 4 * day + 60 * 60000 },
  { id: ids.t4, sessionId: ids.s4, taskId: ids.task3, type: 'pine', growthStage: 'mature', health: 100, plantedAt: now - 3 * day, completedAt: now - 3 * day + 45 * 60000 },
  { id: ids.t5, sessionId: ids.s5, taskId: ids.task3, type: 'pine', growthStage: 'mature', health: 100, plantedAt: now - 3 * day + 2 * 60 * 60000, completedAt: now - 3 * day + 2 * 60 * 60000 + 45 * 60000 },
  { id: ids.t6, sessionId: ids.s6, taskId: ids.task4, type: 'oak', growthStage: 'withered', health: 0, plantedAt: now - 2 * day, completedAt: now - 2 * day + 12 * 60000 },
  { id: ids.t7, sessionId: ids.s7, taskId: ids.task5, type: 'oak', growthStage: 'mature', health: 100, plantedAt: now - 1 * day, completedAt: now - 1 * day + 15 * 60000 },
];

export const SEED_STATS: UserStats = {
  totalFocusMinutes: 222,
  totalSessions: 7,
  totalTreesPlanted: 7,
  currentStreak: 3,
  longestStreak: 3,
  lastActiveDate: format(subDays(new Date(), 1), 'yyyy-MM-dd'),
  coins: 180,
  xp: 620,
  level: 2,
  dailyGoalMinutes: 60,
  unlockedTrees: ['oak', 'pine'],
  selectedTreeType: 'oak',
};

export const SEED_DAILY_LOGS: DailyLog[] = [
  { date: format(subDays(new Date(), 6), 'yyyy-MM-dd'), focusMinutes: 25, sessionsCompleted: 1, goalMet: false },
  { date: format(subDays(new Date(), 5), 'yyyy-MM-dd'), focusMinutes: 20, sessionsCompleted: 1, goalMet: false },
  { date: format(subDays(new Date(), 4), 'yyyy-MM-dd'), focusMinutes: 60, sessionsCompleted: 1, goalMet: true },
  { date: format(subDays(new Date(), 3), 'yyyy-MM-dd'), focusMinutes: 90, sessionsCompleted: 2, goalMet: true },
  { date: format(subDays(new Date(), 2), 'yyyy-MM-dd'), focusMinutes: 12, sessionsCompleted: 1, goalMet: false },
  { date: format(subDays(new Date(), 1), 'yyyy-MM-dd'), focusMinutes: 15, sessionsCompleted: 1, goalMet: false },
];

export const SEED_ACHIEVEMENTS: Achievement[] = [
  { ...ACHIEVEMENTS.find(a => a.id === 'first_seed')!, unlockedAt: now - 6 * day },
  { ...ACHIEVEMENTS.find(a => a.id === 'one_hour')!, unlockedAt: now - 3 * day },
  { ...ACHIEVEMENTS.find(a => a.id === 'streak_3')!, unlockedAt: now - 1 * day },
];
