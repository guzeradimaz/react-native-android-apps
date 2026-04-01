import React from 'react';
import {Pressable, PressableProps, StyleProp, ViewStyle} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import {springs} from '@/theme';

const AnimatedPressableBase = Animated.createAnimatedComponent(Pressable);

interface AnimatedPressableProps extends Omit<PressableProps, 'style'> {
  style?: StyleProp<ViewStyle>;
  scaleDown?: number;
}

export function AnimatedPressable({
  children,
  style,
  scaleDown = 0.96,
  onPressIn,
  onPressOut,
  ...props
}: AnimatedPressableProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}],
  }));

  return (
    <AnimatedPressableBase
      {...props}
      style={[animatedStyle, style]}
      onPressIn={e => {
        scale.value = withSpring(scaleDown, springs.snappy);
        onPressIn?.(e);
      }}
      onPressOut={e => {
        scale.value = withSpring(1, springs.bouncy);
        onPressOut?.(e);
      }}>
      {children}
    </AnimatedPressableBase>
  );
}
