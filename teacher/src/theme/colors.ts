export const colors = {
  background: '#FAFAFA',
  surface: '#FFFFFF',
  surfaceShadow: 'rgba(0, 0, 0, 0.06)',

  primary: '#F43F5E',
  primaryDark: '#E11D48',
  primaryLight: '#FFF1F2',
  primaryMedium: '#FDA4AF',

  math: '#F43F5E',
  mathLight: '#FFF1F2',
  mathDark: '#E11D48',

  physics: '#8B5CF6',
  physicsLight: '#F5F3FF',
  physicsDark: '#7C3AED',

  chemistry: '#14B8A6',
  chemistryLight: '#F0FDFA',
  chemistryDark: '#0D9488',

  textPrimary: '#1E293B',
  textSecondary: '#64748B',
  textMuted: '#94A3B8',
  textWhite: '#FFFFFF',

  success: '#22C55E',
  successLight: '#F0FDF4',
  danger: '#EF4444',
  dangerLight: '#FEF2F2',
  warning: '#F59E0B',
  warningLight: '#FFFBEB',

  border: '#F1F5F9',
  borderMedium: '#E2E8F0',
  divider: '#F1F5F9',

  tabActive: '#F43F5E',
  tabInactive: '#94A3B8',
  tabBackground: '#FFFFFF',

  gold: '#FCD34D',
  goldDark: '#F59E0B',

  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
} as const;

export type SubjectKey = 'math' | 'physics' | 'chemistry';

export const subjectColors: Record<SubjectKey, string> = {
  math: colors.math,
  physics: colors.physics,
  chemistry: colors.chemistry,
};

export const subjectLightColors: Record<SubjectKey, string> = {
  math: colors.mathLight,
  physics: colors.physicsLight,
  chemistry: colors.chemistryLight,
};

export const subjectGradients: Record<SubjectKey, [string, string]> = {
  math: ['#F43F5E', '#FB7185'],
  physics: ['#8B5CF6', '#A78BFA'],
  chemistry: ['#14B8A6', '#5EEAD4'],
};
