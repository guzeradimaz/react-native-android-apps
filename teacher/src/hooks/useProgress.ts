import {useState, useEffect, useCallback} from 'react';
import {UserProgress, QuizScore, Subject, DEFAULT_PROGRESS} from '@/types';
import {loadProgress, saveProgress, resetProgress} from '@/utils/storage';
import {chapters} from '@/data/chapters';

function getTodayString(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getYesterdayString(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(DEFAULT_PROGRESS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = loadProgress();
    setProgress(saved);
    setLoading(false);
  }, []);

  const persist = useCallback(
    (next: UserProgress) => {
      setProgress(next);
      saveProgress(next);
    },
    [],
  );

  const completeTopic = useCallback(
    (topicId: string) => {
      setProgress(prev => {
        if (prev.completedTopics.includes(topicId)) {
          return prev;
        }
        const next: UserProgress = {
          ...prev,
          completedTopics: [...prev.completedTopics, topicId],
          lastLessonId: topicId,
        };
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const addQuizScore = useCallback(
    (score: QuizScore) => {
      setProgress(prev => {
        const percentage = score.total > 0 ? score.score / score.total : 0;
        const bestQuizScore = Math.max(prev.bestQuizScore, percentage);
        const next: UserProgress = {
          ...prev,
          quizScores: [...prev.quizScores, score],
          bestQuizScore,
          lastSubject: score.subject,
        };
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const viewFormula = useCallback(
    (formulaId: string) => {
      setProgress(prev => {
        if (prev.viewedFormulas.includes(formulaId)) {
          return prev;
        }
        const next: UserProgress = {
          ...prev,
          viewedFormulas: [...prev.viewedFormulas, formulaId],
        };
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const updateStreak = useCallback(() => {
    setProgress(prev => {
      const today = getTodayString();
      if (prev.lastActiveDate === today) {
        return prev;
      }

      const yesterday = getYesterdayString();
      const streakDays =
        prev.lastActiveDate === yesterday ? prev.streakDays + 1 : 1;

      const next: UserProgress = {
        ...prev,
        streakDays,
        lastActiveDate: today,
      };
      persist(next);
      return next;
    });
  }, [persist]);

  const resetAll = useCallback(() => {
    const fresh = {...DEFAULT_PROGRESS};
    setProgress(fresh);
    resetProgress();
  }, []);

  const isTopicCompleted = useCallback(
    (topicId: string): boolean => {
      return progress.completedTopics.includes(topicId);
    },
    [progress.completedTopics],
  );

  const getSubjectProgress = useCallback(
    (subject: Subject): {completed: number; total: number} => {
      const subjectChapters = chapters.filter(c => c.subject === subject);
      const allTopicIds = subjectChapters.flatMap(c =>
        c.topics.map(t => t.id),
      );
      const total = allTopicIds.length;
      const completed = allTopicIds.filter(id =>
        progress.completedTopics.includes(id),
      ).length;
      return {completed, total};
    },
    [progress.completedTopics],
  );

  return {
    progress,
    loading,
    completeTopic,
    addQuizScore,
    viewFormula,
    updateStreak,
    resetAll,
    isTopicCompleted,
    getSubjectProgress,
  };
}
