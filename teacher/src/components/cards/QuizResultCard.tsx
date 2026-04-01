import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {Card} from '@/components/ui/Card';
import {colors, typography, spacing} from '@/theme';

interface Props {
  score: number;
  total: number;
  subject: string;
  date: number;
}

const getGrade = (pct: number): {grade: string; color: string} => {
  if (pct >= 0.9) return {grade: 'A+', color: colors.success};
  if (pct >= 0.8) return {grade: 'A', color: colors.success};
  if (pct >= 0.7) return {grade: 'B', color: colors.warning};
  if (pct >= 0.6) return {grade: 'C', color: colors.warning};
  return {grade: 'D', color: colors.danger};
};

export const QuizResultCard: React.FC<Props> = ({
  score,
  total,
  subject,
  date,
}) => {
  const pct = total > 0 ? score / total : 0;
  const {grade, color} = getGrade(pct);
  const dateStr = new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  return (
    <Card style={styles.card}>
      <View style={[styles.gradeBox, {backgroundColor: color + '15'}]}>
        <Text style={[styles.grade, {color}]}>{grade}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.score}>
          {score}/{total} correct
        </Text>
        <Text style={styles.meta}>
          {subject} · {dateStr}
        </Text>
      </View>
      <Text style={[styles.pct, {color}]}>{Math.round(pct * 100)}%</Text>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  gradeBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  grade: {
    ...typography.h3,
    fontWeight: '700',
  },
  content: {
    flex: 1,
  },
  score: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
  },
  meta: {
    ...typography.caption,
    color: colors.textMuted,
    textTransform: 'capitalize',
  },
  pct: {
    ...typography.h4,
    fontWeight: '700',
  },
});
