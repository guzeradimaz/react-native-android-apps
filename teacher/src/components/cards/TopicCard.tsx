import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {AnimatedPressable} from '@/components/ui/AnimatedPressable';
import {colors, typography, spacing, radius, elevation} from '@/theme';
import type {Topic} from '@/types';

interface Props {
  topic: Topic;
  index: number;
  completed: boolean;
  subjectColor: string;
  onPress: () => void;
}

export const TopicCard: React.FC<Props> = ({
  topic,
  index,
  completed,
  subjectColor,
  onPress,
}) => {
  return (
    <AnimatedPressable onPress={onPress} style={styles.card}>
      <View
        style={[
          styles.number,
          {backgroundColor: completed ? subjectColor : colors.border},
        ]}>
        {completed ? (
          <Icon name="checkmark" size={14} color={colors.white} />
        ) : (
          <Text style={styles.numberText}>{index + 1}</Text>
        )}
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{topic.title}</Text>
        <Text style={styles.time}>{topic.readTimeMin} min read</Text>
      </View>
      <Icon name="chevron-forward" size={18} color={colors.textMuted} />
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radius.md,
    padding: spacing.md,
    ...elevation.sm,
    gap: spacing.sm,
  },
  number: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  numberText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  title: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
  },
  time: {
    ...typography.caption,
    color: colors.textMuted,
  },
});
