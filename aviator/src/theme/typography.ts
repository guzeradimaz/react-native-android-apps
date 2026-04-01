import {TextStyle} from 'react-native';

export const typography: Record<string, TextStyle> = {
  heading1: {fontSize: 28, fontWeight: '700', letterSpacing: -0.5},
  heading2: {fontSize: 22, fontWeight: '700', letterSpacing: -0.3},
  heading3: {fontSize: 18, fontWeight: '600'},
  body: {fontSize: 16, fontWeight: '400', lineHeight: 24},
  bodySmall: {fontSize: 14, fontWeight: '400', lineHeight: 20},
  caption: {fontSize: 12, fontWeight: '500'},
  score: {fontSize: 48, fontWeight: '800', letterSpacing: -1},
};
