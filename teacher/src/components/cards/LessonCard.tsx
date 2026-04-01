import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {AnimatedPressable} from '@/components/ui/AnimatedPressable';
import {ProgressBar} from '@/components/ui/ProgressBar';
import {colors, typography, spacing, radius, elevation, subjectColors} from '@/theme';
import type {Chapter, Subject} from '@/types';

interface Props {
  chapter: Chapter;
  completedCount: number;
  onPress: () => void;
}

export const LessonCard: React.FC<Props> = ({
  chapter,
  completedCount,
  onPress,
}) => {
  const color = subjectColors[chapter.subject];
  const progress =
    chapter.topics.length > 0 ? completedCount / chapter.topics.length : 0;

  return (
    <AnimatedPressable onPress={onPress} style={styles.card}>
      <View style={[styles.indicator, {backgroundColor: color}]} />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.number}>Chapter {chapter.number}</Text>
          <Text style={styles.count}>
            {completedCount}/{chapter.topics.length}
          </Text>
        </View>
        <Text style={styles.title}>{chapter.title}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {chapter.description}
        </Text>
        <ProgressBar progress={progress} color={color} style={styles.progress} />
      </View>
      <Icon name="chevron-forward" size={20} color={colors.textMuted} />
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing.md,
    ...elevation.md,
    gap: spacing.sm,
  },
  indicator: {
    width: 4,
    height: '80%',
    borderRadius: 2,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  number: {
    ...typography.caption,
    color: colors.textMuted,
    textTransform: 'uppercase',
  },
  count: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  title: {
    ...typography.h4,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  description: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  progress: {
    marginTop: 4,
  },
});
