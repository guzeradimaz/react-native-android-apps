import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Task, CATEGORY_LABELS, CATEGORY_COLORS } from '../../stores/types';
import { Colors, spacing, borderRadius } from '../../app/theme';
import { formatMinutesToDisplay } from '../../utils/formatTime';

interface TaskCardProps {
  task: Task;
  onPress: () => void;
  onStartFocus?: () => void;
}

export default function TaskCard({ task, onPress, onStartFocus }: TaskCardProps) {
  const progress = task.estimatedMinutes > 0
    ? Math.min(1, task.focusedMinutes / task.estimatedMinutes)
    : 0;

  const priorityColors = { 1: '#40916C', 2: '#F4A261', 3: '#C1292E' };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={styles.container}>
      <View style={styles.topRow}>
        <View style={styles.titleRow}>
          <View style={[styles.priorityDot, { backgroundColor: priorityColors[task.priority] }]} />
          <Text style={styles.title} numberOfLines={1}>{task.title}</Text>
        </View>
        {task.status === 'active' && onStartFocus && (
          <TouchableOpacity onPress={onStartFocus} style={styles.playBtn} activeOpacity={0.7}>
            <Text style={styles.playIcon}>▶</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.metaRow}>
        <View style={[styles.categoryBadge, { backgroundColor: CATEGORY_COLORS[task.category] + '20' }]}>
          <Text style={[styles.categoryText, { color: CATEGORY_COLORS[task.category] }]}>
            {CATEGORY_LABELS[task.category]}
          </Text>
        </View>
        <Text style={styles.timeText}>
          {formatMinutesToDisplay(task.focusedMinutes)} / {formatMinutesToDisplay(task.estimatedMinutes)}
        </Text>
      </View>

      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
      </View>

      {task.status === 'completed' && (
        <View style={styles.completedBadge}>
          <Text style={styles.completedText}>Completed</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.cardDark,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: spacing.sm,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: spacing.sm,
  },
  priorityDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  title: {
    color: Colors.textPrimaryDark,
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  playBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.sm,
  },
  playIcon: {
    color: '#FFFFFF',
    fontSize: 12,
    marginLeft: 2,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  categoryBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '600',
  },
  timeText: {
    color: Colors.textSecondary,
    fontSize: 12,
  },
  progressTrack: {
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primaryLight,
    borderRadius: 2,
  },
  completedBadge: {
    marginTop: spacing.sm,
    alignSelf: 'flex-start',
    backgroundColor: Colors.success + '20',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
  completedText: {
    color: Colors.success,
    fontSize: 11,
    fontWeight: '600',
  },
});
