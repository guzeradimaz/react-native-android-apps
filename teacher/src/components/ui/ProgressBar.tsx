import React, {useEffect} from 'react';
import {View, StyleSheet, ViewStyle} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import {colors, radius, durations, easings} from '@/theme';

interface Props {
  progress: number;
  color?: string;
  backgroundColor?: string;
  height?: number;
  style?: ViewStyle;
}

export const ProgressBar: React.FC<Props> = ({
  progress,
  color = colors.primary,
  backgroundColor = colors.border,
  height = 6,
  style,
}) => {
  const width = useSharedValue(0);

  useEffect(() => {
    width.value = withTiming(Math.min(Math.max(progress, 0), 1), {
      duration: durations.slow,
      easing: easings.easeOut,
    });
  }, [progress, width]);

  const fillStyle = useAnimatedStyle(() => ({
    width: `${width.value * 100}%`,
  }));

  return (
    <View
      style={[styles.container, {height, backgroundColor, borderRadius: height / 2}, style]}>
      <Animated.View
        style={[
          styles.fill,
          {backgroundColor: color, borderRadius: height / 2},
          fillStyle,
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
});
