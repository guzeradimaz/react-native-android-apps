import React from 'react';
import {StyleSheet, ViewStyle} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {colors} from '@/theme';

interface GradientBackgroundProps {
  children: React.ReactNode;
  colors?: string[];
  style?: ViewStyle;
  start?: {x: number; y: number};
  end?: {x: number; y: number};
}

export function GradientBackground({
  children,
  colors: gradientColors,
  style,
  start = {x: 0, y: 0},
  end = {x: 0, y: 1},
}: GradientBackgroundProps) {
  return (
    <LinearGradient
      colors={gradientColors ?? [colors.background, colors.backgroundLight]}
      start={start}
      end={end}
      style={[styles.container, style]}>
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
