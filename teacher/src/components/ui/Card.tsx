import React from 'react';
import {View, ViewStyle, StyleSheet} from 'react-native';
import {colors, radius, elevation} from '@/theme';

interface Props {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  variant?: 'default' | 'outlined' | 'tinted';
  tintColor?: string;
}

export const Card: React.FC<Props> = ({
  children,
  style,
  variant = 'default',
  tintColor,
}) => {
  const variantStyle =
    variant === 'outlined'
      ? styles.outlined
      : variant === 'tinted' && tintColor
        ? {backgroundColor: tintColor}
        : styles.default;

  return <View style={[styles.base, variantStyle, style]}>{children}</View>;
};

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.lg,
    padding: 16,
    ...elevation.md,
  },
  default: {
    backgroundColor: colors.white,
  },
  outlined: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
