import React, {useEffect} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
} from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import {colors, radius, spacing, typography, durations, easings} from '@/theme';

interface StatBarProps {
  label: string;
  value: number;
  maxValue: number;
  gradientColors?: [string, string];
  delay?: number;
  unit?: string;
}

export function StatBar({
  label,
  value,
  maxValue,
  gradientColors = [colors.primary, colors.primaryDark],
  delay = 0,
  unit = '',
}: StatBarProps) {
  const width = useSharedValue(0);
  const percentage = Math.min((value / maxValue) * 100, 100);

  useEffect(() => {
    width.value = withDelay(
      delay,
      withTiming(percentage, {
        duration: durations.slow,
        easing: easings.dramatic,
      }),
    );
  }, [percentage, delay]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${width.value}%`,
  }));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>
          {value}
          {unit}
        </Text>
      </View>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, animatedStyle]}>
          <LinearGradient
            colors={gradientColors}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}
            style={styles.gradient}
          />
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  label: {
    ...typography.caption,
  },
  value: {
    ...typography.caption,
    color: colors.textPrimary,
    fontWeight: '700',
  },
  track: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: radius.full,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: radius.full,
    overflow: 'hidden',
  },
  gradient: {
    flex: 1,
  },
});
