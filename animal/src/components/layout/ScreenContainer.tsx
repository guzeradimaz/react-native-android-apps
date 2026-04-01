import React from 'react';
import {StyleSheet, View, ViewStyle} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {GradientBackground} from '@/components/ui/GradientBackground';
import {colors, spacing} from '@/theme';

interface ScreenContainerProps {
  children: React.ReactNode;
  style?: ViewStyle;
  gradient?: string[];
  padded?: boolean;
}

export function ScreenContainer({
  children,
  style,
  gradient,
  padded = true,
}: ScreenContainerProps) {
  const insets = useSafeAreaInsets();

  return (
    <GradientBackground colors={gradient}>
      <View
        style={[
          styles.container,
          padded && styles.padded,
          {paddingTop: insets.top},
          style,
        ]}>
        {children}
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  padded: {
    paddingHorizontal: spacing.md,
  },
});
