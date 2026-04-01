import {useState, useEffect, useCallback} from 'react';
import {UserProgress, Achievement} from '@/types';
import {allAchievements} from '@/data/achievements';
import {chapters} from '@/data/chapters';

function checkAchievementCriteria(
  achievement: Achievement,
  progress: UserProgress,
): boolean {
  switch (achievement.type) {
    case 'lessons':
      return progress.completedTopics.length >= achievement.requirement;

    case 'quizzes':
      return progress.quizScores.length >= achievement.requirement;

    case 'streak':
      return progress.streakDays >= achievement.requirement;

    case 'formulas':
      return progress.viewedFormulas.length >= achievement.requirement;

    case 'perfect': {
      const perfectCount = progress.quizScores.filter(
        s => s.total > 0 && s.score === s.total,
      ).length;
      return perfectCount >= achievement.requirement;
    }

    case 'speed': {
      // Speed achievements count quizzes completed (requirement as threshold)
      return progress.quizScores.length >= achievement.requirement;
    }

    case 'explorer': {
      const subjects = new Set(['math', 'physics', 'chemistry']);
      const completedSubjects = new Set<string>();
      for (const topicId of progress.completedTopics) {
        for (const chapter of chapters) {
          if (chapter.topics.some(t => t.id === topicId)) {
            completedSubjects.add(chapter.subject);
            break;
          }
        }
      }
      return completedSubjects.size >= subjects.size;
    }

    default:
      return false;
  }
}

export function useAchievements(progress: UserProgress) {
  const [unlockedAchievements, setUnlockedAchievements] = useState<
    Achievement[]
  >([]);
  const [newlyUnlocked, setNewlyUnlocked] = useState<Achievement[]>([]);

  const checkAchievements = useCallback(() => {
    const nowUnlocked: Achievement[] = [];
    const justUnlocked: Achievement[] = [];

    for (const achievement of allAchievements) {
      if (checkAchievementCriteria(achievement, progress)) {
        nowUnlocked.push(achievement);
        if (!progress.unlockedAchievements.includes(achievement.id)) {
          justUnlocked.push(achievement);
        }
      }
    }

    setUnlockedAchievements(nowUnlocked);
    setNewlyUnlocked(justUnlocked);
  }, [progress]);

  useEffect(() => {
    checkAchievements();
  }, [checkAchievements]);

  return {unlockedAchievements, newlyUnlocked, checkAchievements};
}
