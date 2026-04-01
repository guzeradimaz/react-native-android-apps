import React from 'react';
import {
  Pressable,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
} from 'react-native';
import {Text} from './Text';
import {useTheme} from '@/theme';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive';

interface Props {
  title: string;
  variant?: ButtonVariant;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  fullWidth?: boolean;
}

export function Button({
  title,
  variant = 'primary',
  onPress,
  disabled = false,
  loading = false,
  style,
  fullWidth = true,
}: Props) {
  const {colors, radius} = useTheme();

  const getBackgroundColor = () => {
    if (disabled) return colors.fill.disabled;
    switch (variant) {
      case 'primary':
        return colors.accent;
      case 'destructive':
        return colors.error;
      case 'secondary':
      case 'ghost':
        return 'transparent';
    }
  };

  const getTextColor = () => {
    if (disabled) return colors.text.tertiary;
    switch (variant) {
      case 'primary':
      case 'destructive':
        return colors.text.inverse;
      case 'secondary':
      case 'ghost':
        return colors.accent;
    }
  };

  const getBorderStyle = (): ViewStyle | undefined => {
    if (variant === 'secondary' && !disabled) {
      return {borderWidth: 1, borderColor: colors.border.default};
    }
    return undefined;
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({pressed}) => [
        styles.base,
        {
          backgroundColor: getBackgroundColor(),
          borderRadius: radius.lg,
          opacity: pressed ? 0.85 : 1,
          transform: [{scale: pressed ? 0.97 : 1}],
        },
        getBorderStyle(),
        variant === 'ghost' && styles.ghost,
        fullWidth && styles.fullWidth,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={getTextColor()} size="small" />
      ) : (
        <Text variant="bodyEmphasis" color={getTextColor()}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  ghost: {
    height: 40,
  },
  fullWidth: {
    width: '100%',
  },
});
