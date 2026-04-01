import React from 'react';
import {View, StyleSheet} from 'react-native';
import {useTheme} from '@/theme';

interface Props {
  progress: number; // 0-100
  height?: number;
}

export function ProgressBar({progress, height = 4}: Props) {
  const {colors} = useTheme();
  const clampedProgress = Math.min(100, Math.max(0, progress));

  return (
    <View
      style={[
        styles.track,
        {
          height,
          borderRadius: height / 2,
          backgroundColor: colors.border.default,
        },
      ]}>
      <View
        style={[
          styles.fill,
          {
            width: `${clampedProgress}%`,
            height,
            borderRadius: height / 2,
            backgroundColor: colors.accent,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    overflow: 'hidden',
  },
  fill: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
});
