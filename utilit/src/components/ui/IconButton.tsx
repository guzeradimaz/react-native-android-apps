import React from 'react';
import {Pressable, StyleSheet, ViewStyle} from 'react-native';
import {useTheme} from '@/theme';

interface Props {
  icon: React.ReactNode;
  onPress: () => void;
  size?: number;
  style?: ViewStyle;
}

export function IconButton({icon, onPress, size = 40, style}: Props) {
  const {colors} = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        styles.base,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: colors.surface.secondary,
          opacity: pressed ? 0.7 : 1,
        },
        style,
      ]}>
      {icon}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
