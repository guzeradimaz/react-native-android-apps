import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {AnimatedPressable} from '@/components/ui/AnimatedPressable';
import {FormulaText} from '@/components/ui/FormulaText';
import {Badge} from '@/components/ui/Badge';
import {colors, typography, spacing, radius, elevation, subjectColors, subjectLightColors} from '@/theme';
import type {Formula} from '@/types';

interface Props {
  formula: Formula;
  onPress: () => void;
}

export const FormulaCard: React.FC<Props> = ({formula, onPress}) => {
  const color = subjectColors[formula.subject];
  const bgColor = subjectLightColors[formula.subject];

  return (
    <AnimatedPressable onPress={onPress} style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.name} numberOfLines={1}>
          {formula.name}
        </Text>
        <Badge
          label={formula.subject}
          color={color}
          backgroundColor={bgColor}
        />
      </View>
      <View style={[styles.formulaBox, {backgroundColor: bgColor}]}>
        <FormulaText expression={formula.expression} size="small" />
      </View>
      <Text style={styles.category}>{formula.category}</Text>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing.md,
    ...elevation.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  name: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
    flex: 1,
    marginRight: spacing.sm,
  },
  formulaBox: {
    borderRadius: radius.md,
    padding: spacing.sm,
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  category: {
    ...typography.caption,
    color: colors.textMuted,
  },
});
