import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import { Colors, spacing, borderRadius } from '../../app/theme';

interface BlurCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  intensity?: number;
  tint?: string;
}

export default function BlurCard({ children, style, intensity = 18, tint }: BlurCardProps) {
  return (
    <View style={[styles.wrapper, style]}>
      <BlurView
        style={StyleSheet.absoluteFill}
        blurType="light"
        blurAmount={intensity}
        reducedTransparencyFallbackColor={Colors.cardDark}
      />
      <View style={[styles.overlay, tint ? { backgroundColor: tint } : null]} />
      <View style={styles.content}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  content: {
    padding: spacing.lg,
  },
});
