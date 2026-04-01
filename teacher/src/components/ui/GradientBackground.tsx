import React from 'react';
import {ViewStyle} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface Props {
  colors: string[];
  children?: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  start?: {x: number; y: number};
  end?: {x: number; y: number};
}

export const GradientBackground: React.FC<Props> = ({
  colors: gradientColors,
  children,
  style,
  start = {x: 0, y: 0},
  end = {x: 1, y: 1},
}) => {
  return (
    <LinearGradient
      colors={gradientColors}
      start={start}
      end={end}
      style={style}>
      {children}
    </LinearGradient>
  );
};
