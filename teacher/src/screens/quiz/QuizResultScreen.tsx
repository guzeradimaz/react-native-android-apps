import React, {useEffect, useMemo} from 'react';
import {View, Text, ScrollView, StyleSheet} from 'react-native';
import Animated, {FadeInDown, FadeIn} from 'react-native-reanimated';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Ionicons';
import {ScreenContainer} from '@/components/layout/ScreenContainer';
import {Card} from '@/components/ui/Card';
import {Badge} from '@/components/ui/Badge';
import {AnimatedPressable} from '@/components/ui/AnimatedPressable';
import {useProgress} from '@/hooks/useProgress';
import {allQuestions} from '@/data/quizzes';
import {
  colors,
  typography,
  spacing,
  radius,
  subjectColors,
  subjectLightColors,
} from '@/theme';
import type {QuizStackParamList} from '@/navigation/AppNavigator';
import type {Subject} from '@/types';

type Props = NativeStackScreenProps<QuizStackParamList, 'QuizResult'>;

interface GradeInfo {
  letter: string;
  color: string;
  message: string;
}

function getGrade(percentage: number): GradeInfo {
  if (percentage >= 0.95) {
    return {letter: 'A+', color: colors.success, message: 'Excellent!'};
  }
  if (percentage >= 0.85) {
    return {letter: 'A', color: colors.success, message: 'Excellent!'};
  }
  if (percentage >= 0.75) {
    return {letter: 'B', color: '#22D3EE', message: 'Great job!'};
  }
  if (percentage >= 0.6) {
    return {letter: 'C', color: colors.warning, message: 'Good effort!'};
  }
  return {letter: 'D', color: colors.danger, message: 'Keep practicing!'};
}

const subjectLabels: Record<string, string> = {
  math: 'Math',
  physics: 'Physics',
  chemistry: 'Chemistry',
  mixed: 'Mixed',
};

export const QuizResultScreen: React.FC<Props> = ({navigation, route}) => {
  const {score, total, subject, answers} = route.params;
  const {addQuizScore} = useProgress();

  const percentage = total > 0 ? score / total : 0;
  const grade = useMemo(() => getGrade(percentage), [percentage]);
  const percentDisplay = Math.round(percentage * 100);

  const subjectColor =
    subject !== 'mixed'
      ? subjectColors[subject as keyof typeof subjectColors] ?? colors.primary
      : colors.primary;
  const subjectLight =
    subject !== 'mixed'
      ? subjectLightColors[subject as keyof typeof subjectLightColors] ??
        colors.primaryLight
      : colors.primaryLight;

  // Save score on mount
  useEffect(() => {
    addQuizScore({
      quizId: `quiz_${Date.now()}`,
      subject: (subject !== 'mixed' ? subject : 'math') as Subject,
      score,
      total,
      date: Date.now(),
      difficulty: 'medium',
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const wrongAnswers = useMemo(() => {
    return answers
      .filter(a => !a.correct)
      .map(a => {
        const question = allQuestions.find(q => q.id === a.questionId);
        return {
          ...a,
          question,
        };
      })
      .filter(a => a.question != null);
  }, [answers]);

  const handleTryAgain = () => {
    navigation.navigate('QuizHome');
  };

  const handleDone = () => {
    navigation.navigate('QuizHome');
  };

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Score Display */}
        <Animated.View
          entering={FadeIn.duration(500)}
          style={styles.scoreSection}>
          <View style={[styles.gradeCircle, {borderColor: grade.color}]}>
            <Text style={[styles.gradeLetter, {color: grade.color}]}>
              {grade.letter}
            </Text>
          </View>

          <Text style={styles.scoreDisplay}>
            {score}/{total}
          </Text>
          <Text style={styles.percentageText}>{percentDisplay}%</Text>
          <Text style={[styles.messageText, {color: grade.color}]}>
            {grade.message}
          </Text>

          <Badge
            label={subjectLabels[subject] ?? subject}
            color={subjectColor}
            backgroundColor={subjectLight}
            style={styles.subjectBadge}
          />
        </Animated.View>

        {/* Stats Row */}
        <Animated.View entering={FadeInDown.delay(200).duration(400)}>
          <View style={styles.statsRow}>
            <Card style={styles.statCard}>
              <Icon
                name="checkmark-circle"
                size={24}
                color={colors.success}
              />
              <Text style={styles.statValue}>{score}</Text>
              <Text style={styles.statLabel}>Correct</Text>
            </Card>
            <Card style={styles.statCard}>
              <Icon name="close-circle" size={24} color={colors.danger} />
              <Text style={styles.statValue}>{total - score}</Text>
              <Text style={styles.statLabel}>Wrong</Text>
            </Card>
            <Card style={styles.statCard}>
              <Icon name="analytics" size={24} color={colors.physics} />
              <Text style={styles.statValue}>{percentDisplay}%</Text>
              <Text style={styles.statLabel}>Accuracy</Text>
            </Card>
          </View>
        </Animated.View>

        {/* Wrong Answers Review */}
        {wrongAnswers.length > 0 && (
          <Animated.View entering={FadeInDown.delay(400).duration(400)}>
            <Text style={styles.sectionTitle}>Review Incorrect Answers</Text>
            {wrongAnswers.map((item, index) => {
              if (!item.question) {
                return null;
              }
              const q = item.question;
              return (
                <Animated.View
                  key={item.questionId}
                  entering={FadeInDown.delay(500 + index * 80).duration(400)}>
                  <Card style={styles.reviewCard}>
                    <Text style={styles.reviewQuestion}>{q.question}</Text>
                    {item.selectedIndex >= 0 &&
                      item.selectedIndex < q.options.length && (
                        <View style={styles.reviewAnswerRow}>
                          <Icon
                            name="close-circle"
                            size={16}
                            color={colors.danger}
                          />
                          <Text style={styles.reviewWrongAnswer}>
                            Your answer: {q.options[item.selectedIndex]}
                          </Text>
                        </View>
                      )}
                    {item.selectedIndex === -1 && (
                      <View style={styles.reviewAnswerRow}>
                        <Icon
                          name="time-outline"
                          size={16}
                          color={colors.warning}
                        />
                        <Text style={styles.reviewWrongAnswer}>
                          Time expired
                        </Text>
                      </View>
                    )}
                    <View style={styles.reviewAnswerRow}>
                      <Icon
                        name="checkmark-circle"
                        size={16}
                        color={colors.success}
                      />
                      <Text style={styles.reviewCorrectAnswer}>
                        Correct: {q.options[q.correctIndex]}
                      </Text>
                    </View>
                    <Text style={styles.reviewExplanation}>
                      {q.explanation}
                    </Text>
                  </Card>
                </Animated.View>
              );
            })}
          </Animated.View>
        )}

        {/* Action Buttons */}
        <Animated.View
          entering={FadeInDown.delay(wrongAnswers.length > 0 ? 700 : 500).duration(400)}
          style={styles.buttonsContainer}>
          <AnimatedPressable
            onPress={handleTryAgain}
            style={styles.tryAgainButton}>
            <Icon name="refresh" size={20} color={colors.white} />
            <Text style={styles.tryAgainText}>Try Again</Text>
          </AnimatedPressable>
          <AnimatedPressable onPress={handleDone} style={styles.doneButton}>
            <Text style={styles.doneText}>Done</Text>
          </AnimatedPressable>
        </Animated.View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: spacing['2xl'],
  },
  scoreSection: {
    alignItems: 'center',
    marginTop: spacing.xl,
    marginBottom: spacing.lg,
  },
  gradeCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 4,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  gradeLetter: {
    ...typography.hero,
    fontSize: 36,
  },
  scoreDisplay: {
    ...typography.hero,
    color: colors.textPrimary,
    fontSize: 40,
    marginBottom: spacing.xs,
  },
  percentageText: {
    ...typography.h3,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  messageText: {
    ...typography.h2,
    marginBottom: spacing.md,
  },
  subjectBadge: {
    alignSelf: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
    gap: spacing.xs,
  },
  statValue: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  statLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  sectionTitle: {
    ...typography.h4,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  reviewCard: {
    marginBottom: spacing.sm,
  },
  reviewQuestion: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  reviewAnswerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  reviewWrongAnswer: {
    ...typography.bodySmall,
    color: colors.danger,
    flex: 1,
  },
  reviewCorrectAnswer: {
    ...typography.bodySmall,
    color: colors.success,
    flex: 1,
  },
  reviewExplanation: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontStyle: 'italic',
    marginTop: spacing.sm,
    lineHeight: 20,
  },
  buttonsContainer: {
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  tryAgainButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: radius.full,
    gap: spacing.sm,
  },
  tryAgainText: {
    ...typography.button,
    color: colors.white,
  },
  doneButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    paddingVertical: spacing.md,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  doneText: {
    ...typography.button,
    color: colors.textPrimary,
  },
  bottomSpacer: {
    height: spacing.xl,
  },
});
