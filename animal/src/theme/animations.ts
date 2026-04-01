import {Easing} from 'react-native-reanimated';

export const durations = {
  fast: 150,
  normal: 300,
  slow: 500,
  dramatic: 800,
  stagger: 100,
} as const;

export const easings = {
  default: Easing.bezier(0.25, 0.1, 0.25, 1),
  dramatic: Easing.out(Easing.exp),
  bounce: Easing.bezier(0.34, 1.56, 0.64, 1),
  smooth: Easing.inOut(Easing.ease),
} as const;

export const springs = {
  gentle: {damping: 15, stiffness: 150, mass: 1},
  bouncy: {damping: 10, stiffness: 200, mass: 0.8},
  snappy: {damping: 20, stiffness: 300, mass: 0.8},
} as const;
