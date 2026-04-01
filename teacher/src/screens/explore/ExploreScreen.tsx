import React, {useMemo} from 'react';
import {View, Text, ScrollView, StyleSheet} from 'react-native';
import Animated, {FadeInDown} from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {ScreenContainer} from '@/components/layout/ScreenContainer';
import {Card} from '@/components/ui/Card';
import {AnimatedPressable} from '@/components/ui/AnimatedPressable';
import {GradientBackground} from '@/components/ui/GradientBackground';
import {AtomIcon} from '@/components/svg/SubjectIcons';
import {MathIcon, PhysicsIcon, ChemistryIcon} from '@/components/svg/SubjectIcons';
import {useProgress} from '@/hooks/useProgress';
import {subjects} from '@/data/subjects';
import {dailyFacts} from '@/data/dailyFacts';
import {chapters} from '@/data/chapters';
import {colors, typography, spacing, radius, elevation} from '@/theme';
import type {Subject, Topic} from '@/types';

const subjectIcons: Record<Subject, React.FC<{size?: number; color?: string}>> = {
  math: MathIcon,
  physics: PhysicsIcon,
  chemistry: ChemistryIcon,
};

function getDayOfYear(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay);
}

function findTopicById(topicId: string): {topic: Topic; subjectName: string; chapterTitle: string} | null {
  for (const chapter of chapters) {
    const topic = chapter.topics.find(t => t.id === topicId);
    if (topic) {
      const subjectInfo = subjects.find(s => s.id === chapter.subject);
      return {
        topic,
        subjectName: subjectInfo?.name ?? chapter.subject,
        chapterTitle: chapter.title,
      };
    }
  }
  return null;
}

export const ExploreScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const {progress, getSubjectProgress} = useProgress();

  const dailyFact = useMemo(() => {
    const index = getDayOfYear() % dailyFacts.length;
    return dailyFacts[index];
  }, []);

  const continueLearning = useMemo(() => {
    if (!progress.lastLessonId) {return null;}
    return findTopicById(progress.lastLessonId);
  }, [progress.lastLessonId]);

  const totalLessonsCompleted = progress.completedTopics.length;
  const totalQuizzesTaken = progress.quizScores.length;
  const streakDays = progress.streakDays;

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <Animated.View entering={FadeInDown.delay(0).duration(500)} style={styles.header}>
          <View style={styles.headerRow}>
            <View>
              <Text style={styles.title}>SciLearn</Text>
              <Text style={styles.subtitle}>Explore. Learn. Discover.</Text>
            </View>
            <AtomIcon size={40} color={colors.primary} />
          </View>
        </Animated.View>

        {/* Daily Science Fact */}
        <Animated.View entering={FadeInDown.delay(100).duration(500)}>
          <Card style={styles.factCard} variant="tinted" tintColor={colors.primaryLight}>
            <View style={styles.factHeader}>
              <Icon name="bulb-outline" size={20} color={colors.primary} />
              <Text style={styles.factLabel}>Daily Science Fact</Text>
            </View>
            <Text style={styles.factText}>{dailyFact}</Text>
          </Card>
        </Animated.View>

        {/* Continue Learning */}
        {continueLearning && (
          <Animated.View entering={FadeInDown.delay(200).duration(500)}>
            <AnimatedPressable
              onPress={() => navigation.navigate('Lessons')}
              style={styles.continueCard}>
              <Card>
                <View style={styles.continueHeader}>
                  <Icon name="play-circle-outline" size={22} color={colors.primary} />
                  <Text style={styles.continueLabel}>Continue Learning</Text>
                </View>
                <Text style={styles.continueTitle}>{continueLearning.topic.title}</Text>
                <Text style={styles.continueSubtitle}>
                  {continueLearning.subjectName} &middot; {continueLearning.chapterTitle}
                </Text>
                <View style={styles.continueButton}>
                  <Text style={styles.continueButtonText}>Continue</Text>
                  <Icon name="arrow-forward" size={16} color={colors.white} />
                </View>
              </Card>
            </AnimatedPressable>
          </Animated.View>
        )}

        {/* Subject Cards */}
        <Animated.View entering={FadeInDown.delay(300).duration(500)}>
          <Text style={styles.sectionTitle}>Subjects</Text>
        </Animated.View>

        {subjects.map((subject, index) => {
          const SubjectIcon = subjectIcons[subject.id];
          const subjectProgress = getSubjectProgress(subject.id);
          return (
            <Animated.View
              key={subject.id}
              entering={FadeInDown.delay(400 + index * 100).duration(500)}>
              <AnimatedPressable
                onPress={() => navigation.navigate('Lessons')}
                style={styles.subjectPressable}>
                <GradientBackground
                  colors={subject.gradient}
                  style={styles.subjectCard}>
                  <View style={styles.subjectRow}>
                    <View style={styles.subjectInfo}>
                      <Text style={styles.subjectName}>{subject.name}</Text>
                      <Text style={styles.subjectMeta}>
                        {subject.chaptersCount} chapters &middot; {subject.lessonsCount} lessons
                      </Text>
                      {subjectProgress.completed > 0 && (
                        <Text style={styles.subjectProgress}>
                          {subjectProgress.completed}/{subjectProgress.total} completed
                        </Text>
                      )}
                    </View>
                    <View style={styles.subjectIconContainer}>
                      <SubjectIcon size={48} color="rgba(255,255,255,0.9)" />
                    </View>
                  </View>
                </GradientBackground>
              </AnimatedPressable>
            </Animated.View>
          );
        })}

        {/* Quick Quiz CTA */}
        <Animated.View entering={FadeInDown.delay(700).duration(500)}>
          <AnimatedPressable
            onPress={() => navigation.navigate('Quiz')}
            style={styles.quizPressable}>
            <GradientBackground
              colors={[colors.primary, '#FB7185']}
              style={styles.quizCard}>
              <View style={styles.quizContent}>
                <View style={styles.quizTextArea}>
                  <Text style={styles.quizTitle}>Test Your Knowledge</Text>
                  <Text style={styles.quizSubtitle}>
                    Take a quick quiz and challenge yourself
                  </Text>
                </View>
                <View style={styles.quizIconContainer}>
                  <Icon name="flash" size={32} color="rgba(255,255,255,0.9)" />
                </View>
              </View>
            </GradientBackground>
          </AnimatedPressable>
        </Animated.View>

        {/* Progress Summary */}
        <Animated.View entering={FadeInDown.delay(800).duration(500)}>
          <Text style={styles.sectionTitle}>Your Progress</Text>
          <View style={styles.statsRow}>
            <Card style={styles.statCard}>
              <Icon name="book-outline" size={24} color={colors.primary} />
              <Text style={styles.statValue}>{totalLessonsCompleted}</Text>
              <Text style={styles.statLabel}>Lessons{'\n'}Completed</Text>
            </Card>
            <Card style={styles.statCard}>
              <Icon name="help-circle-outline" size={24} color={colors.physics} />
              <Text style={styles.statValue}>{totalQuizzesTaken}</Text>
              <Text style={styles.statLabel}>Quizzes{'\n'}Taken</Text>
            </Card>
            <Card style={styles.statCard}>
              <Icon name="flame-outline" size={24} color={colors.warning} />
              <Text style={styles.statValue}>{streakDays}</Text>
              <Text style={styles.statLabel}>Streak{'\n'}Days</Text>
            </Card>
          </View>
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
  header: {
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    ...typography.hero,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  factCard: {
    marginBottom: spacing.md,
  },
  factHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  factLabel: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '600',
  },
  factText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    lineHeight: 20,
  },
  continueCard: {
    marginBottom: spacing.md,
  },
  continueHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  continueLabel: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '600',
  },
  continueTitle: {
    ...typography.h4,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  continueSubtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  continueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
  },
  continueButtonText: {
    ...typography.caption,
    color: colors.white,
    fontWeight: '600',
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  subjectPressable: {
    marginBottom: spacing.md,
  },
  subjectCard: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    ...elevation.md,
  },
  subjectRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subjectInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  subjectName: {
    ...typography.h3,
    color: colors.white,
    marginBottom: spacing.xs,
  },
  subjectMeta: {
    ...typography.bodySmall,
    color: 'rgba(255,255,255,0.85)',
  },
  subjectProgress: {
    ...typography.caption,
    color: 'rgba(255,255,255,0.75)',
    marginTop: spacing.xs,
  },
  subjectIconContainer: {
    width: 64,
    height: 64,
    borderRadius: radius.lg,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quizPressable: {
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },
  quizCard: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    ...elevation.md,
  },
  quizContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quizTextArea: {
    flex: 1,
    marginRight: spacing.md,
  },
  quizTitle: {
    ...typography.h3,
    color: colors.white,
    marginBottom: spacing.xs,
  },
  quizSubtitle: {
    ...typography.bodySmall,
    color: 'rgba(255,255,255,0.85)',
  },
  quizIconContainer: {
    width: 56,
    height: 56,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statCard: {
    flex: 1,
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
  bottomSpacer: {
    height: spacing.xl,
  },
});
