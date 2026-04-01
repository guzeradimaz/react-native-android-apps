import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors, radius, spacing, typography} from '@/theme';

interface BadgeProps {
  label: string;
  color?: string;
  small?: boolean;
}

export function Badge({label, color = colors.primary, small}: BadgeProps) {
  return (
    <View
      style={[
        styles.badge,
        small && styles.badgeSmall,
        {backgroundColor: color + '20', borderColor: color + '40'},
      ]}>
      <Text
        style={[
          small ? typography.micro : typography.caption,
          {color},
          small && styles.textSmall,
        ]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  badgeSmall: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  textSmall: {
    fontSize: 10,
  },
});
