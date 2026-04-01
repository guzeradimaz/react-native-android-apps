export const calculateSessionCoins = (
  actualMinutes: number,
  completionPercentage: number,
): number => {
  let coins = Math.floor(actualMinutes / 5);

  // 100% completion bonus
  if (completionPercentage >= 100) {
    coins += 10;
  }

  return coins;
};

export const STREAK_MILESTONE_REWARDS: Record<number, number> = {
  7: 50,
  14: 100,
  30: 250,
  60: 500,
  100: 1000,
};

export const DAILY_GOAL_REWARD = 20;
