import React, {useMemo} from 'react';
import {View, Text, ScrollView, Alert, StyleSheet} from 'react-native';
import Animated, {FadeInDown} from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/Ionicons';
import {ScreenContainer} from '@/components/layout/ScreenContainer';
import {Card} from '@/components/ui/Card';
import {AnimatedPressable} from '@/components/ui/AnimatedPressable';
import {GradientBackground} from '@/components/ui/GradientBackground';
import {ProgressBar} from '@/components/ui/ProgressBar';
import {AchievementCard} from '@/components/cards/AchievementCard';
import {AtomIcon} from '@/components/svg/SubjectIcons';
import {useProgress} from '@/hooks/useProgress';
import {useAchievements} from '@/hooks/useAchievements';
import {allAchievements} from '@/data/achievements';
import {chapters} from '@/data/chapters';
import {colors, typography, spacing, radius, elevation} from '@/theme';
import type {Subject} from '@/types';

const subjectConfig: {id: Subject; name: string; color: string}[] = [
  {id: 'math', name: 'Mathematics', color: colors.math},
  {id: 'physics', name: 'Physics', color: colors.physics},
  {id: 'chemistry', name: 'Chemistry', color: colors.chemistry},
];

function getLevel(totalCompleted: number): {level: number; label: string} {
  if (totalCompleted >= 40) {return {level: 5, label: 'Expert'};}
  if (totalCompleted >= 25) {return {level: 4, label: 'Advanced'};}
  if (totalCompleted >= 15) {return {level: 3, label: 'Intermediate'};}
  if (totalCompleted >= 5) {return {level: 2, label: 'Beginner'};}
  return {level: 1, label: 'Newcomer'};
}

export const ProfileScreen: React.FC = () => {
  const {progress, getSubjectProgress, resetAll} = useProgress();
  const {unlockedAchievements} = useAchievements(progress);

  const totalTopics = useMemo(() => {
    return chapters.reduce((sum, ch) => sum + ch.topics.length, 0);
  }, []);

  const totalCompleted = progress.completedTopics.length;
  const totalQuizzes = progress.quizScores.length;
  const quizzesPassed = progress.quizScores.filter(
    s => s.total > 0 && s.score / s.total >= 0.5,
  ).length;
  const streakDays = progress.streakDays;
  const bestScore = Math.round(progress.bestQuizScore * 100);

  const levelInfo = useMemo(() => getLevel(totalCompleted), [totalCompleted]);

  const subjectProgressData = useMemo(() => {
    return subjectConfig.map(s => {
      const {completed, total} = getSubjectProgress(s.id);
      return {
        ...s,
        completed,
        total,
        percentage: total > 0 ? completed / total : 0,
      };
    });
  }, [getSubjectProgress]);

  const unlockedIds = useMemo(
    () => new Set(unlockedAchievements.map(a => a.id)),
    [unlockedAchievements],
  );

  const handleReset = () => {
    Alert.alert(
      'Reset Progress',
      'Are you sure you want to reset all your progress? This action cannot be undone.',
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => resetAll(),
        },
      ],
    );
  };

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <Animated.View entering={FadeInDown.delay(0).duration(500)}>
          <Text style={styles.screenTitle}>Profile</Text>
        </Animated.View>

        {/* Avatar Area */}
        <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.avatarSection}>
          <GradientBackground
            colors={[colors.primary, '#FB7185']}
            style={styles.avatarCircle}>
            <AtomIcon size={48} color={colors.white} />
          </GradientBackground>
          <Text style={styles.studentLabel}>Science Student</Text>
          <View style={styles.levelBadge}>
            <Icon name="star" size={14} color={colors.warning} />
            <Text style={styles.levelText}>
              Level {levelInfo.level} &middot; {levelInfo.label}
            </Text>
          </View>
        </Animated.View>

        {/* Stats Grid 2x2 */}
        <Animated.View entering={FadeInDown.delay(200).duration(500)}>
          <View style={styles.statsGrid}>
            <Card style={styles.statsCell}>
              <Icon name="book-outline" size={22} color={colors.primary} />
              <Text style={styles.statValue}>{totalCompleted}/{totalTopics}</Text>
              <Text style={styles.statLabel}>Lessons Completed</Text>
            </Card>
            <Card style={styles.statsCell}>
              <Icon name="checkmark-circle-outline" size={22} color={colors.chemistry} />
              <Text style={styles.statValue}>{quizzesPassed}</Text>
              <Text style={styles.statLabel}>Quizzes Passed</Text>
            </Card>
            <Card style={styles.statsCell}>
              <Icon name="flame-outline" size={22} color={colors.warning} />
              <Text style={styles.statValue}>{streakDays}</Text>
              <Text style={styles.statLabel}>Streak Days</Text>
            </Card>
            <Card style={styles.statsCell}>
              <Icon name="trophy-outline" size={22} color={colors.physics} />
              <Text style={styles.statValue}>{bestScore}%</Text>
              <Text style={styles.statLabel}>Best Score</Text>
            </Card>
          </View>
        </Animated.View>

        {/* Subject Progress */}
        <Animated.View entering={FadeInDown.delay(300).duration(500)}>
          <Text style={styles.sectionTitle}>Subject Progress</Text>
          <Card style={styles.progressCard}>
            {subjectProgressData.map((subject, index) => (
              <View
                key={subject.id}
                style={[
                  styles.progressRow,
                  index < subjectProgressData.length - 1 && styles.progressRowBorder,
                ]}>
                <View style={styles.progressHeader}>
                  <Text style={styles.progressSubjectName}>{subject.name}</Text>
                  <Text style={styles.progressPercentage}>
                    {subject.completed}/{subject.total}
                  </Text>
                </View>
                <ProgressBar
                  progress={subject.percentage}
                  color={subject.color}
                  height={8}
                />
              </View>
            ))}
          </Card>
        </Animated.View>

        {/* Achievements */}
        <Animated.View entering={FadeInDown.delay(400).duration(500)}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.achievementsScroll}>
            {allAchievements.map(achievement => (
              <AchievementCard
                key={achievement.id}
                achievement={achievement}
                unlocked={unlockedIds.has(achievement.id)}
              />
            ))}
          </ScrollView>
        </Animated.View>

        {/* Reset Progress */}
        <Animated.View entering={FadeInDown.delay(500).duration(500)} style={styles.resetSection}>
          <AnimatedPressable onPress={handleReset} style={styles.resetButton}>
            <Icon name="trash-outline" size={18} color={colors.danger} />
            <Text style={styles.resetText}>Reset Progress</Text>
          </AnimatedPressable>
        </Animated.View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  screenTitle: {
    ...typography.h1,
    color: colors.textPrimary,
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  avatarCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  studentLabel: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  levelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.warningLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
  levelText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  statsCell: {
    width: '48.5%',
    flexGrow: 1,
    flexBasis: '45%',
    alignItems: 'center',
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  statValue: {
    ...typography.h2,
    color: colors.textPrimary,
  },
  statLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  progressCard: {
    gap: spacing.md,
  },
  progressRow: {
    paddingBottom: spacing.md,
  },
  progressRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  progressSubjectName: {
    ...typography.bodySemibold,
    color: colors.textPrimary,
  },
  progressPercentage: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  achievementsScroll: {
    paddingRight: spacing.md,
    gap: spacing.md,
  },
  resetSection: {
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.danger,
    backgroundColor: colors.dangerLight,
  },
  resetText: {
    ...typography.bodySemibold,
    color: colors.danger,
  },
  bottomSpacer: {
    height: spacing.xl,
  },
});
