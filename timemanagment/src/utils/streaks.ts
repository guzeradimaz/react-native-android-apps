import { format, subDays, isEqual, parseISO, startOfDay } from 'date-fns';

export const getTodayDate = (): string => format(new Date(), 'yyyy-MM-dd');

export const getYesterdayDate = (): string => format(subDays(new Date(), 1), 'yyyy-MM-dd');

export const checkAndUpdateStreak = (
  lastActiveDate: string,
  currentStreak: number,
): { newStreak: number; isNewDay: boolean } => {
  const today = getTodayDate();
  const yesterday = getYesterdayDate();

  if (lastActiveDate === today) {
    return { newStreak: currentStreak, isNewDay: false };
  }

  if (lastActiveDate === yesterday) {
    return { newStreak: currentStreak + 1, isNewDay: true };
  }

  // Streak broken or first time
  return { newStreak: 1, isNewDay: true };
};

export const isToday = (dateStr: string): boolean => {
  return dateStr === getTodayDate();
};
