import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import { Colors, spacing, borderRadius, typography } from '../../app/theme';
import { useTaskStore } from '../../stores/useTaskStore';
import { useForestStore } from '../../stores/useForestStore';
import { useUserStore } from '../../stores/useUserStore';
import { useTimer } from '../../hooks/useTimer';
import { formatMsToTimerLong } from '../../utils/formatTime';
import { calculateSessionXP } from '../../utils/xp';
import { calculateSessionCoins } from '../../utils/coins';
import { checkAchievements } from '../../utils/achievements';
import TimerRing from '../../components/timer/TimerRing';
import DurationPicker from '../../components/timer/DurationPicker';
import TreeRenderer from '../../components/trees/TreeRenderer';
import Button from '../../components/common/Button';
import Header from '../../components/common/Header';
import { showConfirmDialog } from '../../components/common/ConfirmDialog';
import type { RootStackParamList, MainTabParamList } from '../../navigation/types';

export default function FocusScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<MainTabParamList, 'Focus'>>();

  // Fix: select raw tasks array, filter in useMemo to avoid infinite loop
  const allTasks = useTaskStore(s => s.tasks);
  const tasks = useMemo(() => allTasks.filter(t => t.status === 'active'), [allTasks]);

  const startSession = useTaskStore(s => s.startSession);
  const pauseSession = useTaskStore(s => s.pauseSession);
  const resumeSession = useTaskStore(s => s.resumeSession);
  const completeSession = useTaskStore(s => s.completeSession);
  const abandonSession = useTaskStore(s => s.abandonSession);
  const activeTimer = useTaskStore(s => s.activeTimer);

  const plantTree = useForestStore(s => s.plantTree);
  const completeTree = useForestStore(s => s.completeTree);
  const witherTree = useForestStore(s => s.witherTree);
  const trees = useForestStore(s => s.trees);

  const stats = useUserStore(s => s.stats);
  const addXP = useUserStore(s => s.addXP);
  const addCoins = useUserStore(s => s.addCoins);
  const recordSession = useUserStore(s => s.recordSession);
  const recordTreePlanted = useUserStore(s => s.recordTreePlanted);
  const updateStreak = useUserStore(s => s.updateStreak);
  const updateDailyLog = useUserStore(s => s.updateDailyLog);
  const achievements = useUserStore(s => s.achievements);
  const addAchievements = useUserStore(s => s.addAchievements);

  const timer = useTimer();
  const completedRef = useRef(false);

  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [duration, setDuration] = useState(0.25);
  const [currentTreeId, setCurrentTreeId] = useState<string | null>(null);

  // Set initial task selection
  useEffect(() => {
    if (route.params?.taskId) {
      setSelectedTaskId(route.params.taskId);
    } else if (!selectedTaskId && tasks.length > 0) {
      setSelectedTaskId(tasks[0].id);
    }
  }, [route.params?.taskId, tasks.length]);

  const doComplete = useCallback(() => {
    const session = completeSession();
    if (!session || !currentTreeId) return;

    completeTree(currentTreeId);

    const { isNewDay } = updateStreak();
    const xp = calculateSessionXP(session.actualMinutes, session.completionPercentage, isNewDay, stats.currentStreak);
    const coins = calculateSessionCoins(session.actualMinutes, session.completionPercentage);

    addXP(xp);
    addCoins(coins);
    recordSession(session.actualMinutes);
    updateDailyLog(session.actualMinutes);

    const newAchievements = checkAchievements(
      { ...stats, totalSessions: stats.totalSessions + 1, totalFocusMinutes: stats.totalFocusMinutes + session.actualMinutes },
      trees,
      achievements,
      session.actualMinutes,
    );
    addAchievements(newAchievements);

    navigation.navigate('SessionCompleteModal', {
      sessionId: session.id,
      xpEarned: xp,
      coinsEarned: coins,
      completionPercentage: session.completionPercentage,
      treeType: session.treeType,
      newAchievements: newAchievements.map(a => a.title),
    });

    setCurrentTreeId(null);
  }, [currentTreeId, stats, trees, achievements]);

  // Auto-complete: use ref to prevent double-fire
  useEffect(() => {
    if (timer.isCompleted && activeTimer && !completedRef.current) {
      completedRef.current = true;
      doComplete();
    }
    if (!timer.isActive) {
      completedRef.current = false;
    }
  }, [timer.isCompleted, timer.isActive]);

  const handleStart = useCallback(() => {
    if (!selectedTaskId) return;
    completedRef.current = false;
    const { session, treeId } = startSession(selectedTaskId, duration, stats.selectedTreeType);
    plantTree(treeId, session.id, selectedTaskId, stats.selectedTreeType);
    setCurrentTreeId(treeId);
    recordTreePlanted();
  }, [selectedTaskId, duration, stats.selectedTreeType]);

  const handleAbandon = useCallback(() => {
    showConfirmDialog(
      'Abandon Session?',
      'Your tree will die! Are you sure you want to give up?',
      () => {
        const session = abandonSession();
        if (session && currentTreeId) {
          witherTree(currentTreeId, session.completionPercentage);
          recordSession(session.actualMinutes);
          updateDailyLog(session.actualMinutes);
        }
        setCurrentTreeId(null);
      },
      'Give Up',
    );
  }, [currentTreeId]);

  const handlePause = useCallback(() => {
    if (timer.isPaused) {
      resumeSession();
    } else {
      pauseSession();
    }
  }, [timer.isPaused]);

  const selectedTask = tasks.find(t => t.id === selectedTaskId);

  // ACTIVE SESSION VIEW
  if (timer.isActive) {
    return (
      <View style={styles.container}>
        <Header title="Focus" showCoins showStreak />

        <View style={styles.activeContent}>
          {/* Glow background */}
          <View style={styles.glowCircle} />

          <Text style={styles.taskName}>{selectedTask?.title ?? 'Focus Session'}</Text>

          <View style={styles.treeContainer}>
            <TimerRing progress={timer.progress} size={280}>
              <TreeRenderer
                type={stats.selectedTreeType}
                progress={timer.progress}
                size={150}
              />
            </TimerRing>
          </View>

          <Text style={styles.timerText}>{formatMsToTimerLong(timer.remainingMs)}</Text>

          <View style={styles.progressPill}>
            <View style={[styles.progressPillFill, { width: `${timer.progress * 100}%` }]} />
            <Text style={styles.progressPillText}>{Math.round(timer.progress * 100)}%</Text>
          </View>

          <View style={styles.controls}>
            <TouchableOpacity
              onPress={handlePause}
              style={[styles.controlBtnTouch, styles.controlBtnSecondary]}
              activeOpacity={0.7}
            >
              <Text style={styles.controlBtnIcon}>{timer.isPaused ? '▶' : '⏸'}</Text>
              <Text style={styles.controlBtnLabel}>
                {timer.isPaused ? 'Resume' : `Pause (${3 - timer.pauseCount})`}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={doComplete}
              style={[styles.controlBtnTouch, styles.controlBtnPrimary]}
              activeOpacity={0.7}
            >
              <Text style={styles.controlBtnIcon}>✓</Text>
              <Text style={[styles.controlBtnLabel, { color: '#FFF' }]}>Done</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={handleAbandon} style={styles.abandonBtn}>
            <Text style={styles.abandonText}>Give up</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // SETUP VIEW
  return (
    <View style={styles.container}>
      <Header title="Focus" showCoins showStreak />

      <ScrollView contentContainerStyle={styles.setupContent} showsVerticalScrollIndicator={false}>
        {/* Tree preview with glow */}
        <View style={styles.previewTree}>
          <View style={styles.previewGlow} />
          <TreeRenderer type={stats.selectedTreeType} progress={1} size={180} />
          <Text style={styles.treeLabel}>
            {stats.selectedTreeType.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())}
          </Text>
        </View>

        {/* Task selector */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionIcon}>📋</Text>
          <Text style={styles.sectionTitle}>Select Task</Text>
        </View>
        {tasks.length === 0 ? (
          <TouchableOpacity
            onPress={() => navigation.navigate('AddTaskModal')}
            style={styles.emptyTaskCard}
            activeOpacity={0.7}
          >
            <Text style={styles.emptyTaskIcon}>+</Text>
            <Text style={styles.emptyTaskText}>Create your first task</Text>
          </TouchableOpacity>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.taskScroll}>
            {tasks.map(task => (
              <TouchableOpacity
                key={task.id}
                onPress={() => setSelectedTaskId(task.id)}
                style={[styles.taskChip, selectedTaskId === task.id && styles.taskChipActive]}
                activeOpacity={0.7}
              >
                <Text style={styles.taskChipPriority}>
                  {task.priority === 1 ? '🟢' : task.priority === 2 ? '🟡' : '🔴'}
                </Text>
                <Text style={[styles.taskChipText, selectedTaskId === task.id && styles.taskChipTextActive]} numberOfLines={1}>
                  {task.title}
                </Text>
                <Text style={styles.taskChipTime}>{task.estimatedMinutes}m</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {/* Duration */}
        <View style={[styles.sectionHeader, { marginTop: spacing.xxl }]}>
          <Text style={styles.sectionIcon}>⏱</Text>
          <Text style={styles.sectionTitle}>Duration</Text>
        </View>
        <DurationPicker selected={duration} onSelect={setDuration} />

        {/* Start button */}
        <TouchableOpacity
          onPress={handleStart}
          disabled={!selectedTaskId}
          activeOpacity={0.8}
          style={[styles.startBtn, !selectedTaskId && styles.startBtnDisabled]}
        >
          <View style={styles.startBtnInner}>
            <Text style={styles.startBtnIcon}>🌱</Text>
            <Text style={styles.startBtnText}>Start Focus</Text>
          </View>
        </TouchableOpacity>

        <Text style={styles.hint}>
          Stay focused and watch your tree grow
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundDark,
  },
  // Setup view
  setupContent: {
    padding: spacing.lg,
    paddingBottom: 120,
    alignItems: 'center',
  },
  previewTree: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
    position: 'relative',
  },
  previewGlow: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: Colors.primary,
    opacity: 0.08,
    top: -10,
  },
  treeLabel: {
    ...typography.captionBold,
    color: Colors.primaryLight,
    marginTop: spacing.md,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  sectionIcon: {
    fontSize: 16,
  },
  sectionTitle: {
    ...typography.captionBold,
    color: Colors.textSecondary,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  taskScroll: {
    alignSelf: 'stretch',
    marginBottom: spacing.lg,
  },
  taskChip: {
    backgroundColor: Colors.cardDark,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    marginRight: spacing.sm,
    borderWidth: 1.5,
    borderColor: Colors.border,
    minWidth: 130,
  },
  taskChipActive: {
    borderColor: Colors.primaryLight,
    backgroundColor: Colors.primary + '18',
    shadowColor: Colors.primaryLight,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  taskChipPriority: {
    fontSize: 10,
    marginBottom: 4,
  },
  taskChipText: {
    color: Colors.textPrimaryDark,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  taskChipTextActive: {
    color: Colors.primaryLight,
  },
  taskChipTime: {
    color: Colors.textMuted,
    fontSize: 11,
    fontWeight: '500',
  },
  emptyTaskCard: {
    alignSelf: 'stretch',
    backgroundColor: Colors.cardDark,
    borderRadius: borderRadius.lg,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderStyle: 'dashed',
    paddingVertical: spacing.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  emptyTaskIcon: {
    fontSize: 28,
    color: Colors.primaryLight,
    marginBottom: spacing.sm,
  },
  emptyTaskText: {
    color: Colors.textSecondary,
    fontSize: 14,
  },
  startBtn: {
    marginTop: spacing.xxxl,
    alignSelf: 'stretch',
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  startBtnDisabled: {
    opacity: 0.4,
  },
  startBtnInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: spacing.lg + 2,
    gap: spacing.sm,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  startBtnIcon: {
    fontSize: 20,
  },
  startBtnText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  hint: {
    ...typography.small,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
  // Active session view
  activeContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: 100,
    position: 'relative',
  },
  glowCircle: {
    position: 'absolute',
    width: 350,
    height: 350,
    borderRadius: 175,
    backgroundColor: Colors.primary,
    opacity: 0.06,
  },
  taskName: {
    ...typography.h3,
    color: Colors.textPrimaryDark,
    marginBottom: spacing.xl,
    letterSpacing: 0.3,
  },
  treeContainer: {
    marginBottom: spacing.xxl,
  },
  timerText: {
    ...typography.timer,
    color: Colors.textPrimaryDark,
    marginBottom: spacing.md,
  },
  progressPill: {
    width: 200,
    height: 28,
    backgroundColor: Colors.cardDark,
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: spacing.xxxl,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
  },
  progressPillFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: Colors.primary + '40',
    borderRadius: 14,
  },
  progressPillText: {
    textAlign: 'center',
    color: Colors.primaryLight,
    fontSize: 13,
    fontWeight: '700',
  },
  controls: {
    flexDirection: 'row',
    gap: spacing.md,
    alignSelf: 'stretch',
  },
  controlBtnTouch: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.lg,
    gap: spacing.sm,
  },
  controlBtnSecondary: {
    backgroundColor: Colors.cardDark,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  controlBtnPrimary: {
    backgroundColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  controlBtnIcon: {
    fontSize: 16,
    color: Colors.textPrimaryDark,
  },
  controlBtnLabel: {
    color: Colors.textPrimaryDark,
    fontSize: 14,
    fontWeight: '600',
  },
  abandonBtn: {
    marginTop: spacing.xxl,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  abandonText: {
    color: Colors.danger,
    fontSize: 13,
    fontWeight: '500',
    opacity: 0.7,
  },
});
