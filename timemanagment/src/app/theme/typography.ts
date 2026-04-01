import { scale } from './spacing';
import { Platform } from 'react-native';

const fontFamily = Platform.OS === 'ios' ? 'System' : 'Roboto';

export const typography = {
  h1: {
    fontSize: scale(32),
    fontWeight: '700' as const,
    fontFamily,
    letterSpacing: -0.5,
  },
  h2: {
    fontSize: scale(24),
    fontWeight: '700' as const,
    fontFamily,
    letterSpacing: -0.3,
  },
  h3: {
    fontSize: scale(20),
    fontWeight: '600' as const,
    fontFamily,
  },
  body: {
    fontSize: scale(16),
    fontWeight: '400' as const,
    fontFamily,
  },
  bodyBold: {
    fontSize: scale(16),
    fontWeight: '600' as const,
    fontFamily,
  },
  caption: {
    fontSize: scale(13),
    fontWeight: '400' as const,
    fontFamily,
  },
  captionBold: {
    fontSize: scale(13),
    fontWeight: '600' as const,
    fontFamily,
  },
  small: {
    fontSize: scale(11),
    fontWeight: '400' as const,
    fontFamily,
  },
  timer: {
    fontSize: scale(48),
    fontWeight: '300' as const,
    fontFamily,
    letterSpacing: 2,
  },
  stat: {
    fontSize: scale(28),
    fontWeight: '700' as const,
    fontFamily,
  },
} as const;
