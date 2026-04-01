import {AppState} from '../context/types';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  check: (stats: AppState['stats']) => boolean;
}

export const achievementsList: Achievement[] = [
  {
    id: 'first_flight',
    title: 'First Flight',
    description: 'Play your first game',
    icon: 'airplane-takeoff',
    check: s => s.gamesPlayed >= 1,
  },
  {
    id: 'score_10',
    title: 'Rookie',
    description: 'Score 10 points',
    icon: 'star-outline',
    check: s => s.bestScore >= 10,
  },
  {
    id: 'score_25',
    title: 'Pilot',
    description: 'Score 25 points',
    icon: 'star-half-full',
    check: s => s.bestScore >= 25,
  },
  {
    id: 'score_50',
    title: 'Ace',
    description: 'Score 50 points',
    icon: 'star',
    check: s => s.bestScore >= 50,
  },
  {
    id: 'score_100',
    title: 'Legend',
    description: 'Score 100 points',
    icon: 'trophy',
    check: s => s.bestScore >= 100,
  },
  {
    id: 'games_10',
    title: 'Persistent',
    description: 'Play 10 games',
    icon: 'refresh',
    check: s => s.gamesPlayed >= 10,
  },
  {
    id: 'games_50',
    title: 'Veteran',
    description: 'Play 50 games',
    icon: 'shield-check',
    check: s => s.gamesPlayed >= 50,
  },
  {
    id: 'quiz_perfect',
    title: 'Scholar',
    description: 'Perfect quiz round (10/10)',
    icon: 'school',
    check: s => s.quizBestScore >= 10,
  },
  {
    id: 'quiz_streak_5',
    title: 'On Fire!',
    description: '5 correct answers in a row',
    icon: 'fire',
    check: s => s.quizBestStreak >= 5,
  },
  {
    id: 'obstacles_100',
    title: 'Marathon',
    description: 'Pass 100 obstacles total',
    icon: 'flag-checkered',
    check: s => s.totalObstaclesPassed >= 100,
  },
];

export function checkAchievements(
  stats: AppState['stats'],
  current: Record<string, boolean>,
): Record<string, boolean> {
  const updated = {...current};
  for (const a of achievementsList) {
    if (!updated[a.id] && a.check(stats)) {
      updated[a.id] = true;
    }
  }
  return updated;
}
