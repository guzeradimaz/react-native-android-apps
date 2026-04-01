import {colors} from '@/theme';

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export function formatDate(timestamp: number): string {
  const d = new Date(timestamp);
  return `${MONTH_NAMES[d.getMonth()]} ${d.getDate()}`;
}

export function getSubjectLabel(subject: string): string {
  if (!subject) {
    return '';
  }
  return subject.charAt(0).toUpperCase() + subject.slice(1);
}

export function getGrade(percentage: number): {grade: string; color: string} {
  if (percentage >= 0.9) {
    return {grade: 'A+', color: colors.success};
  }
  if (percentage >= 0.8) {
    return {grade: 'A', color: colors.success};
  }
  if (percentage >= 0.7) {
    return {grade: 'B', color: colors.warning};
  }
  if (percentage >= 0.6) {
    return {grade: 'C', color: colors.warning};
  }
  return {grade: 'D', color: colors.danger};
}
