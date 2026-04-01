import React from 'react';
import {Text, StyleSheet} from 'react-native';
import {AnimatedPressable} from './AnimatedPressable';
import {colors, typography, radius, subjectColors, subjectLightColors} from '@/theme';
import type {Subject} from '@/types';

interface Props {
  subject: Subject | 'all';
  label: string;
  selected: boolean;
  onPress: () => void;
}

const chipColors: Record<string, {active: string; bg: string}> = {
  all: {active: colors.primary, bg: colors.primaryLight},
  math: {active: subjectColors.math, bg: subjectLightColors.math},
  physics: {active: subjectColors.physics, bg: subjectLightColors.physics},
  chemistry: {active: subjectColors.chemistry, bg: subjectLightColors.chemistry},
};

export const SubjectChip: React.FC<Props> = ({
  subject,
  label,
  selected,
  onPress,
}) => {
  const c = chipColors[subject];

  return (
    <AnimatedPressable
      onPress={onPress}
      style={[
        styles.chip,
        selected
          ? {backgroundColor: c.active}
          : {backgroundColor: c.bg},
      ]}>
      <Text
        style={[
          styles.text,
          {color: selected ? colors.white : c.active},
        ]}>
        {label}
      </Text>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: radius.full,
  },
  text: {
    ...typography.caption,
    fontWeight: '600',
    fontSize: 14,
  },
});
