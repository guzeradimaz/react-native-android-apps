import {QuizQuestion, Difficulty} from '@/types';
import {allQuestions} from '@/data/quizzes';

export function shuffleArray<T>(arr: T[]): T[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function getQuizQuestions(
  subject: string | undefined,
  difficulty: string,
  count: number,
): QuizQuestion[] {
  let filtered = allQuestions.filter(
    q => q.difficulty === (difficulty as Difficulty),
  );

  if (subject) {
    filtered = filtered.filter(q => q.subject === subject);
  }

  const shuffled = shuffleArray(filtered);
  return shuffled.slice(0, count);
}

export function calculateScore(
  answers: {correct: boolean}[],
): {score: number; total: number; percentage: number} {
  const total = answers.length;
  const score = answers.filter(a => a.correct).length;
  const percentage = total > 0 ? score / total : 0;
  return {score, total, percentage};
}
