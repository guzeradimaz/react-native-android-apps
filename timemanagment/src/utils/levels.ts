export const calculateLevel = (totalXP: number): number => {
  return Math.max(1, Math.floor(Math.sqrt(totalXP / 100)));
};

export const xpForLevel = (level: number): number => {
  return level * level * 100;
};

export const xpProgressInLevel = (totalXP: number): { current: number; needed: number; percentage: number } => {
  const level = calculateLevel(totalXP);
  const currentLevelXP = xpForLevel(level);
  const nextLevelXP = xpForLevel(level + 1);
  const current = totalXP - currentLevelXP;
  const needed = nextLevelXP - currentLevelXP;
  return {
    current,
    needed,
    percentage: Math.min(100, (current / needed) * 100),
  };
};
