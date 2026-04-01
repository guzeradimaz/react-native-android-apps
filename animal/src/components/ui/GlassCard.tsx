import React from 'react';
import {Platform, StyleSheet, View, ViewStyle} from 'react-native';
import {BlurView} from '@react-native-community/blur';
import {colors, radius, elevation} from '@/theme';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  elevated?: boolean;
  blurAmount?: number;
}

export function GlassCard({
  children,
  style,
  elevated,
  blurAmount = 20,
}: GlassCardProps) {
  return (
    <View style={[styles.wrapper, elevated && styles.wrapperElevated, style]}>
      {Platform.OS === 'ios' ? (
        <BlurView
          style={StyleSheet.absoluteFill}
          blurType="dark"
          blurAmount={blurAmount}
          reducedTransparencyFallbackColor={colors.backgroundLight}
        />
      ) : (
        <View
          style={[
            StyleSheet.absoluteFill,
            styles.androidFallback,
            elevated && styles.androidFallbackElevated,
          ]}
        />
      )}
      <View style={styles.overlay} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: radius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },
  wrapperElevated: {
    borderColor: colors.glassElevatedBorder,
    ...elevation.lg,
  },
  androidFallback: {
    backgroundColor: colors.glass,
  },
  androidFallbackElevated: {
    backgroundColor: colors.glassElevated,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.glass,
  },
});
