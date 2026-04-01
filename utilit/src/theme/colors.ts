export const lightColors = {
  background: {
    primary: '#FAFAFA',
    secondary: '#F2F2F7',
  },
  surface: {
    primary: '#FFFFFF',
    secondary: '#F5F5F5',
    elevated: '#FFFFFF',
  },
  text: {
    primary: '#1A1A1A',
    secondary: '#6B6B6B',
    tertiary: '#9E9E9E',
    inverse: '#FFFFFF',
  },
  border: {
    default: '#E5E5EA',
    subtle: '#F0F0F0',
  },
  fill: {
    disabled: '#E8E8ED',
  },
  accent: '#2563EB',
  success: '#30D158',
  warning: '#FF9F0A',
  error: '#E63946',
};

export const darkColors = {
  background: {
    primary: '#000000',
    secondary: '#1C1C1E',
  },
  surface: {
    primary: '#2C2C2E',
    secondary: '#3A3A3C',
    elevated: '#2C2C2E',
  },
  text: {
    primary: '#F5F5F7',
    secondary: '#98989F',
    tertiary: '#636366',
    inverse: '#FFFFFF',
  },
  border: {
    default: '#3A3A3C',
    subtle: '#2C2C2E',
  },
  fill: {
    disabled: '#3A3A3C',
  },
  accent: '#2563EB',
  success: '#30D158',
  warning: '#FF9F0A',
  error: '#E63946',
};

export const fileTypeColors = {
  pdf: {primary: '#E63946', tintLight: '#FDEAEC', tintDark: '#3D1216'},
  audio: {primary: '#6C63FF', tintLight: '#EEEDFF', tintDark: '#1E1A4A'},
  image: {primary: '#2D9D78', tintLight: '#E6F5F0', tintDark: '#0F2E24'},
  document: {primary: '#E88D30', tintLight: '#FDF0E0', tintDark: '#3A2810'},
  video: {primary: '#D946A8', tintLight: '#FCEDF7', tintDark: '#3A1230'},
  archive: {primary: '#8B8B8D', tintLight: '#F0F0F2', tintDark: '#2A2A2C'},
  unknown: {primary: '#8B8B8D', tintLight: '#F0F0F2', tintDark: '#2A2A2C'},
};

export type ThemeColors = typeof lightColors;
