export const calculateSessionXP = (
  actualMinutes: number,
  completionPercentage: number,
  isFirstSessionToday: boolean,
  currentStreak: number,
): number => {
  let xp = Math.floor(actualMinutes * 2);

  // 100% completion bonus
  if (completionPercentage >= 100) {
    xp += 50;
  }

  // First session of the day bonus
  if (isFirstSessionToday) {
    xp += 25;
  }

  // Streak bonus
  if (currentStreak > 0) {
    xp += currentStreak * 5;
  }

  return xp;
};
