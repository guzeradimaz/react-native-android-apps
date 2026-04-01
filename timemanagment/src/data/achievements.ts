import { Achievement } from '../stores/types';

export const ACHIEVEMENTS: Omit<Achievement, 'unlockedAt'>[] = [
  // Session milestones
  { id: 'first_seed', title: 'First Seed', description: 'Complete your first focus session', icon: 'seed', requirement: { type: 'totalSessions', value: 1 }, coinReward: 10, xpReward: 50 },
  { id: 'ten_sessions', title: 'Getting Started', description: 'Complete 10 focus sessions', icon: 'sprout', requirement: { type: 'totalSessions', value: 10 }, coinReward: 50, xpReward: 200 },
  { id: 'fifty_sessions', title: 'Focused Mind', description: 'Complete 50 focus sessions', icon: 'tree', requirement: { type: 'totalSessions', value: 50 }, coinReward: 150, xpReward: 500 },
  { id: 'hundred_sessions', title: 'Focus Master', description: 'Complete 100 focus sessions', icon: 'forest', requirement: { type: 'totalSessions', value: 100 }, coinReward: 300, xpReward: 1000 },

  // Tree planting
  { id: 'ten_trees', title: 'Sapling Gardener', description: 'Plant 10 trees', icon: 'garden', requirement: { type: 'treesPlanted', value: 10 }, coinReward: 50, xpReward: 200 },
  { id: 'fifty_trees', title: 'Forest Keeper', description: 'Plant 50 trees', icon: 'keeper', requirement: { type: 'treesPlanted', value: 50 }, coinReward: 200, xpReward: 1000 },
  { id: 'hundred_trees', title: 'Forest Legend', description: 'Plant 100 trees', icon: 'legend', requirement: { type: 'treesPlanted', value: 100 }, coinReward: 500, xpReward: 2500 },

  // Focus time
  { id: 'one_hour', title: 'Hour Power', description: 'Accumulate 1 hour of focus time', icon: 'clock', requirement: { type: 'totalMinutes', value: 60 }, coinReward: 30, xpReward: 100 },
  { id: 'ten_hours', title: 'Time Investor', description: 'Accumulate 10 hours of focus time', icon: 'hourglass', requirement: { type: 'totalMinutes', value: 600 }, coinReward: 100, xpReward: 500 },
  { id: 'fifty_hours', title: 'Time Baron', description: 'Accumulate 50 hours of focus time', icon: 'crown', requirement: { type: 'totalMinutes', value: 3000 }, coinReward: 300, xpReward: 1500 },
  { id: 'hundred_hours', title: 'Centurion', description: 'Accumulate 100 hours of focus time', icon: 'medal', requirement: { type: 'totalMinutes', value: 6000 }, coinReward: 1000, xpReward: 5000 },

  // Single session
  { id: 'marathon', title: 'Marathon Focus', description: 'Complete a 60+ minute session', icon: 'fire', requirement: { type: 'singleSession', value: 60 }, coinReward: 100, xpReward: 500 },
  { id: 'ultramarathon', title: 'Ultramarathon', description: 'Complete a 120+ minute session', icon: 'meteor', requirement: { type: 'singleSession', value: 120 }, coinReward: 300, xpReward: 1500 },

  // Streaks
  { id: 'streak_3', title: 'Three in a Row', description: 'Maintain a 3-day streak', icon: 'flame1', requirement: { type: 'streak', value: 3 }, coinReward: 30, xpReward: 100 },
  { id: 'streak_7', title: 'Week Warrior', description: 'Maintain a 7-day streak', icon: 'flame2', requirement: { type: 'streak', value: 7 }, coinReward: 100, xpReward: 500 },
  { id: 'streak_14', title: 'Two Week Champion', description: 'Maintain a 14-day streak', icon: 'flame3', requirement: { type: 'streak', value: 14 }, coinReward: 200, xpReward: 1000 },
  { id: 'streak_30', title: 'Month Master', description: 'Maintain a 30-day streak', icon: 'flame4', requirement: { type: 'streak', value: 30 }, coinReward: 500, xpReward: 2500 },
  { id: 'streak_60', title: 'Unstoppable', description: 'Maintain a 60-day streak', icon: 'flame5', requirement: { type: 'streak', value: 60 }, coinReward: 750, xpReward: 3500 },
  { id: 'streak_100', title: 'Legend', description: 'Maintain a 100-day streak', icon: 'flame6', requirement: { type: 'streak', value: 100 }, coinReward: 1000, xpReward: 5000 },

  // Level
  { id: 'level_5', title: 'Rising Star', description: 'Reach level 5', icon: 'star1', requirement: { type: 'level', value: 5 }, coinReward: 100, xpReward: 0 },
  { id: 'level_10', title: 'Seasoned Grower', description: 'Reach level 10', icon: 'star2', requirement: { type: 'level', value: 10 }, coinReward: 250, xpReward: 0 },
  { id: 'level_20', title: 'Grand Master', description: 'Reach level 20', icon: 'star3', requirement: { type: 'level', value: 20 }, coinReward: 500, xpReward: 0 },

  // Diversity
  { id: 'diverse_3', title: 'Variety Lover', description: 'Use 3 different tree types', icon: 'palette', requirement: { type: 'treeTypes', value: 3 }, coinReward: 50, xpReward: 200 },
  { id: 'diverse_5', title: 'Diverse Forest', description: 'Use 5 different tree types', icon: 'rainbow', requirement: { type: 'treeTypes', value: 5 }, coinReward: 200, xpReward: 500 },

  // Tasks
  { id: 'tasks_5', title: 'Task Starter', description: 'Complete 5 tasks', icon: 'check1', requirement: { type: 'tasksCompleted', value: 5 }, coinReward: 50, xpReward: 200 },
  { id: 'tasks_20', title: 'Task Terminator', description: 'Complete 20 tasks', icon: 'check2', requirement: { type: 'tasksCompleted', value: 20 }, coinReward: 300, xpReward: 1000 },
  { id: 'tasks_50', title: 'Productivity Machine', description: 'Complete 50 tasks', icon: 'check3', requirement: { type: 'tasksCompleted', value: 50 }, coinReward: 500, xpReward: 2000 },
];
