export type TaskCategory =
  | 'work'
  | 'study'
  | 'personal'
  | 'health'
  | 'creative'
  | 'other';

export type TreeType =
  | 'oak'
  | 'pine'
  | 'cherry_blossom'
  | 'maple'
  | 'willow'
  | 'bamboo'
  | 'cactus'
  | 'bonsai'
  | 'palm'
  | 'redwood';

export type TreeGrowthStage =
  | 'seed'
  | 'sprout'
  | 'sapling'
  | 'young'
  | 'mature'
  | 'withered'
  | 'dead';

export interface Task {
  id: string;
  title: string;
  estimatedMinutes: number;
  focusedMinutes: number;
  category: TaskCategory;
  priority: 1 | 2 | 3;
  status: 'active' | 'completed' | 'abandoned';
  notes?: string;
  createdAt: number;
  completedAt?: number;
  sessions: string[];
}

export interface FocusSession {
  id: string;
  taskId: string;
  treeType: TreeType;
  plannedMinutes: number;
  actualMinutes: number;
  startedAt: number;
  endedAt?: number;
  status: 'active' | 'completed' | 'abandoned';
  completionPercentage: number;
  treeId: string;
}

export interface Tree {
  id: string;
  sessionId: string;
  taskId: string;
  type: TreeType;
  growthStage: TreeGrowthStage;
  health: number;
  plantedAt: number;
  completedAt?: number;
}

export interface UserStats {
  totalFocusMinutes: number;
  totalSessions: number;
  totalTreesPlanted: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
  coins: number;
  xp: number;
  level: number;
  dailyGoalMinutes: number;
  unlockedTrees: TreeType[];
  selectedTreeType: TreeType;
}

export interface DailyLog {
  date: string;
  focusMinutes: number;
  sessionsCompleted: number;
  goalMet: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  requirement: {
    type: 'totalMinutes' | 'totalSessions' | 'streak' | 'treesPlanted' | 'level' | 'singleSession' | 'treeTypes' | 'tasksCompleted';
    value: number;
  };
  coinReward: number;
  xpReward: number;
  unlockedAt?: number;
}

export const CATEGORY_LABELS: Record<TaskCategory, string> = {
  work: 'Work',
  study: 'Study',
  personal: 'Personal',
  health: 'Health',
  creative: 'Creative',
  other: 'Other',
};

export const CATEGORY_COLORS: Record<TaskCategory, string> = {
  work: '#4A90D9',
  study: '#7B68EE',
  personal: '#52B788',
  health: '#E76F51',
  creative: '#F4A261',
  other: '#8D99AE',
};
