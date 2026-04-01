import React from 'react';
import {Pressable, ViewStyle} from 'react-native';
import {useTheme} from '@/theme';

interface Props {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
}

export function Card({children, onPress, style}: Props) {
  const {colors, radius, shadows, isDark} = useTheme();

  const cardStyle: ViewStyle = {
    backgroundColor: colors.surface.primary,
    borderRadius: radius.xl,
    padding: 16,
    ...shadows.low,
    ...(isDark ? {borderWidth: 1, borderColor: colors.border.default} : {}),
  };

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({pressed}) => [
          cardStyle,
          {
            opacity: pressed ? 0.9 : 1,
            transform: [{scale: pressed ? 0.98 : 1}],
          },
          style,
        ]}>
        {children}
      </Pressable>
    );
  }

  return (
    <Pressable style={[cardStyle, style]} disabled>
      {children}
    </Pressable>
  );
}
