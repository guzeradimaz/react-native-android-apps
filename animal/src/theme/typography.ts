import {TextStyle} from 'react-native';
import {colors} from './colors';

export const typography: Record<string, TextStyle> = {
  hero: {
    fontSize: 36,
    fontWeight: '700',
    letterSpacing: -0.5,
    color: colors.textPrimary,
  },
  h1: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.3,
    color: colors.textPrimary,
  },
  h2: {
    fontSize: 22,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  h3: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  body: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
    color: colors.textPrimary,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
    color: colors.textSecondary,
  },
  caption: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  micro: {
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 0.5,
    color: colors.textSecondary,
  },
};
