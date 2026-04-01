import { ACHIEVEMENTS } from '../data/achievements';
import { Achievement, UserStats, Tree } from '../stores/types';

export const checkAchievements = (
  stats: UserStats,
  trees: Tree[],
  currentAchievements: Achievement[],
  latestSessionMinutes?: number,
): Achievement[] => {
  const newlyUnlocked: Achievement[] = [];
  const unlockedIds = new Set(currentAchievements.filter(a => a.unlockedAt).map(a => a.id));

  const uniqueTreeTypes = new Set(trees.filter(t => t.growthStage !== 'dead' && t.growthStage !== 'withered').map(t => t.type));
  const tasksCompleted = new Set(trees.filter(t => t.growthStage === 'mature').map(t => t.taskId)).size;

  for (const achievement of ACHIEVEMENTS) {
    if (unlockedIds.has(achievement.id)) continue;

    let met = false;
    const { type, value } = achievement.requirement;

    switch (type) {
      case 'totalMinutes':
        met = stats.totalFocusMinutes >= value;
        break;
      case 'totalSessions':
        met = stats.totalSessions >= value;
        break;
      case 'streak':
        met = stats.currentStreak >= value;
        break;
      case 'treesPlanted':
        met = stats.totalTreesPlanted >= value;
        break;
      case 'level':
        met = stats.level >= value;
        break;
      case 'singleSession':
        met = (latestSessionMinutes ?? 0) >= value;
        break;
      case 'treeTypes':
        met = uniqueTreeTypes.size >= value;
        break;
      case 'tasksCompleted':
        met = tasksCompleted >= value;
        break;
    }

    if (met) {
      newlyUnlocked.push({
        ...achievement,
        unlockedAt: Date.now(),
      });
    }
  }

  return newlyUnlocked;
};
