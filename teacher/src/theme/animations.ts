import {Easing} from 'react-native-reanimated';

export const springs = {
  gentle: {
    damping: 20,
    stiffness: 150,
    mass: 1,
  },
  bouncy: {
    damping: 12,
    stiffness: 200,
    mass: 0.8,
  },
  snappy: {
    damping: 20,
    stiffness: 300,
    mass: 0.8,
  },
} as const;

export const durations = {
  fast: 150,
  normal: 300,
  slow: 500,
} as const;

export const easings = {
  easeOut: Easing.out(Easing.cubic),
  easeIn: Easing.in(Easing.cubic),
  easeInOut: Easing.inOut(Easing.cubic),
} as const;
