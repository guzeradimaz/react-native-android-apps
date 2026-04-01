export const colors = {
  // Base — rich dark with subtle warmth
  background: '#09090B',
  backgroundLight: '#131316',
  surface: '#1A1A1F',

  // Glass — warm-tinted transparency
  glass: 'rgba(255, 252, 248, 0.05)',
  glassBorder: 'rgba(255, 252, 248, 0.08)',
  glassElevated: 'rgba(255, 252, 248, 0.07)',
  glassElevatedBorder: 'rgba(255, 252, 248, 0.12)',

  // Text — warm ivory hierarchy
  textPrimary: '#EEECEA',
  textSecondary: '#908D96',
  textAccent: '#CDA46C',
  textMuted: '#5A5764',

  // Primary — warm amber gold
  primary: '#CDA46C',
  primaryDark: '#B08A52',

  // Semantic
  success: '#4EAA78',
  danger: '#C84848',
  warning: '#C89A4A',

  // Arena
  vsFireStart: '#C04040',
  vsFireEnd: '#D47A38',
  winnerGoldStart: '#E0BA5C',
  winnerGoldEnd: '#C49838',
  statWin: '#4EAA78',
  statLose: '#C04040',
  statTie: '#C89A4A',

  // Tab bar
  tabActive: '#CDA46C',
  tabInactive: '#5A5764',

  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
} as const;

export const biomeGradients: Record<string, [string, string]> = {
  savanna: ['#C89A4A', '#A67E32'],
  ocean: ['#3A8CB0', '#2A6C8A'],
  forest: ['#4A9A6C', '#387A52'],
  arctic: ['#8AC4D4', '#6AAAB8'],
  desert: ['#C87A3A', '#A86228'],
  mountains: ['#7A5CB0', '#5E4290'],
};

export const biomeColors: Record<string, string> = {
  savanna: '#C89A4A',
  ocean: '#3A8CB0',
  forest: '#4A9A6C',
  arctic: '#8AC4D4',
  desert: '#C87A3A',
  mountains: '#7A5CB0',
};

export const conservationColors: Record<string, string> = {
  LC: '#4EAA78',
  NT: '#7AB85A',
  VU: '#C89A4A',
  EN: '#C86838',
  CR: '#C04040',
  EW: '#7A5CB0',
  EX: '#3A3840',
};
