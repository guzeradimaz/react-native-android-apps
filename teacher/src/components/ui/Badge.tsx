import React from 'react';
import {View, Text, StyleSheet, ViewStyle} from 'react-native';
import {colors, typography, radius} from '@/theme';

interface Props {
  label: string;
  color?: string;
  backgroundColor?: string;
  style?: ViewStyle;
}

export const Badge: React.FC<Props> = ({
  label,
  color = colors.primary,
  backgroundColor = colors.primaryLight,
  style,
}) => {
  return (
    <View style={[styles.badge, {backgroundColor}, style]}>
      <Text style={[styles.text, {color}]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.full,
    alignSelf: 'flex-start',
  },
  text: {
    ...typography.caption,
    fontWeight: '600',
  },
});
