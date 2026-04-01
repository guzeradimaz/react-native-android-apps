import React from 'react';
import {Pressable, PressableProps, ViewStyle} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import {springs} from '@/theme';

const AnimatedPressableBase = Animated.createAnimatedComponent(Pressable);

interface Props extends PressableProps {
  style?: ViewStyle | ViewStyle[];
  scaleValue?: number;
}

export const AnimatedPressable: React.FC<Props> = ({
  children,
  style,
  scaleValue = 0.97,
  onPressIn,
  onPressOut,
  ...props
}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}],
  }));

  return (
    <AnimatedPressableBase
      {...props}
      style={[animatedStyle, style]}
      onPressIn={e => {
        scale.value = withSpring(scaleValue, springs.snappy);
        onPressIn?.(e);
      }}
      onPressOut={e => {
        scale.value = withSpring(1, springs.gentle);
        onPressOut?.(e);
      }}>
      {children}
    </AnimatedPressableBase>
  );
};
