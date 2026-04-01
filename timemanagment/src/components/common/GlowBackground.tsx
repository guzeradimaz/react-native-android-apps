import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors } from '../../app/theme';

interface GlowBackgroundProps {
  color?: string;
  size?: number;
  top?: number;
  right?: number;
  opacity?: number;
}

export default function GlowBackground({
  color = Colors.primary,
  size = 300,
  top = -100,
  right = -50,
  opacity = 0.07,
}: GlowBackgroundProps) {
  return (
    <View
      style={[
        styles.glow,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
          top,
          right,
          opacity,
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  glow: {
    position: 'absolute',
  },
});
