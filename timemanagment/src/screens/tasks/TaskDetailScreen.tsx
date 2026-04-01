import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, spacing, borderRadius, typography } from '../../app/theme';
import { useTaskStore } from '../../stores/useTaskStore';
import { CATEGORY_LABELS, CATEGORY_COLORS } from '../../stores/types';
import { formatMinutesToDisplay } from '../../utils/formatTime';
import Header from '../../components/common/Header';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { showConfirmDialog } from '../../components/common/ConfirmDialog';
import type { TasksStackParamList, RootStackParamList } from '../../navigation/types';
import type { RouteProp } from '@react-navigation/native';

export default function TaskDetailScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<TasksStackParamList, 'TaskDetail'>>();
  const { taskId } = route.params;

  const task = useTaskStore(s => s.tasks.find(t => t.id === taskId));
  const sessions = useTaskStore(s => s.sessions.filter(se => se.taskId === taskId));
  const completeTask = useTaskStore(s => s.completeTask);
  const deleteTask = useTaskStore(s => s.deleteTask);

  if (!task) {
    return (
      <View style={styles.container}>
        <Header title="Task" leftAction={{ icon: '←', onPress: () => navigation.goBack() }} />
        <Text style={styles.notFound}>Task not found</Text>
      </View>
    );
  }

  const progress = task.estimatedMinutes > 0
    ? Math.min(1, task.focusedMinutes / task.estimatedMinutes)
    : 0;

  return (
    <View style={styles.container}>
      <Header
        title="Task Details"
        leftAction={{ icon: '←', onPress: () => navigation.goBack() }}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.taskTitle}>{task.title}</Text>

        <View style={styles.badges}>
          <View style={[styles.badge, { backgroundColor: CATEGORY_COLORS[task.category] + '20' }]}>
            <Text style={[styles.badgeText, { color: CATEGORY_COLORS[task.category] }]}>
              {CATEGORY_LABELS[task.category]}
            </Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              Priority: {task.priority === 1 ? '🟢 Low' : task.priority === 2 ? '🟡 Med' : '🔴 High'}
            </Text>
          </View>
        </View>

        <Card style={styles.statsCard}>
          <View style={styles.statRow}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{formatMinutesToDisplay(task.focusedMinutes)}</Text>
              <Text style={styles.statLabel}>Focused</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{formatMinutesToDisplay(task.estimatedMinutes)}</Text>
              <Text style={styles.statLabel}>Estimated</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{sessions.length}</Text>
              <Text style={styles.statLabel}>Sessions</Text>
            </View>
          </View>

          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
          </View>
          <Text style={styles.progressText}>{Math.round(progress * 100)}% complete</Text>
        </Card>

        {task.notes && (
          <Card style={styles.notesCard}>
            <Text style={styles.notesLabel}>Notes</Text>
            <Text style={styles.notesText}>{task.notes}</Text>
          </Card>
        )}

        {sessions.length > 0 && (
          <Card style={styles.sessionsCard}>
            <Text style={styles.sessionsTitle}>Focus Sessions</Text>
            {sessions.map(s => (
              <View key={s.id} style={styles.sessionItem}>
                <Text style={styles.sessionIcon}>
                  {s.status === 'completed' ? '🌳' : '🥀'}
                </Text>
                <View style={styles.sessionInfo}>
                  <Text style={styles.sessionTime}>
                    {formatMinutesToDisplay(s.actualMinutes)}
                  </Text>
                  <Text style={styles.sessionDate}>
                    {new Date(s.startedAt).toLocaleDateString()}
                  </Text>
                </View>
                <Text style={styles.sessionPercent}>
                  {Math.round(s.completionPercentage)}%
                </Text>
              </View>
            ))}
          </Card>
        )}

        {task.status === 'active' && (
          <View style={styles.actions}>
            <Button
              title="Start Focus"
              onPress={() => navigation.navigate('MainTabs', { screen: 'Focus', params: { taskId: task.id } })}
              size="lg"
            />
            <Button
              title="Mark Complete"
              onPress={() => completeTask(task.id)}
              variant="secondary"
              size="lg"
            />
            <Button
              title="Delete"
              onPress={() => showConfirmDialog(
                'Delete Task',
                'This will permanently delete this task.',
                () => { deleteTask(task.id); navigation.goBack(); },
              )}
              variant="danger"
              size="sm"
            />
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundDark,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: 120,
  },
  taskTitle: {
    ...typography.h1,
    color: Colors.textPrimaryDark,
    marginBottom: spacing.md,
  },
  notFound: {
    ...typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.huge,
  },
  badges: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  badge: {
    backgroundColor: Colors.cardDark,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  badgeText: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  statsCard: {
    marginBottom: spacing.lg,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: spacing.lg,
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    ...typography.h3,
    color: Colors.textPrimaryDark,
  },
  statLabel: {
    ...typography.small,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  progressTrack: {
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primaryLight,
    borderRadius: 3,
  },
  progressText: {
    ...typography.small,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  notesCard: {
    marginBottom: spacing.lg,
  },
  notesLabel: {
    ...typography.captionBold,
    color: Colors.textSecondary,
    marginBottom: spacing.sm,
  },
  notesText: {
    ...typography.body,
    color: Colors.textPrimaryDark,
    lineHeight: 22,
  },
  sessionsCard: {
    marginBottom: spacing.lg,
  },
  sessionsTitle: {
    ...typography.captionBold,
    color: Colors.textSecondary,
    marginBottom: spacing.md,
  },
  sessionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: spacing.sm,
  },
  sessionIcon: {
    fontSize: 20,
  },
  sessionInfo: {
    flex: 1,
  },
  sessionTime: {
    color: Colors.textPrimaryDark,
    fontSize: 14,
    fontWeight: '600',
  },
  sessionDate: {
    color: Colors.textSecondary,
    fontSize: 11,
  },
  sessionPercent: {
    color: Colors.primaryLight,
    fontSize: 14,
    fontWeight: '700',
  },
  actions: {
    gap: spacing.md,
    marginTop: spacing.lg,
  },
});
