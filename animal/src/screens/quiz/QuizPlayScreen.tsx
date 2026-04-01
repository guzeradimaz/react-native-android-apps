import React, {useEffect} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import Animated, {FadeInDown, FadeIn} from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import {ScreenContainer} from '@/components/layout/ScreenContainer';
import {GlassCard} from '@/components/ui/GlassCard';
import {AnimatedPressable} from '@/components/ui/AnimatedPressable';
import {useQuiz} from '@/hooks/useQuiz';
import {colors, radius, spacing, typography, elevation} from '@/theme';

export function QuizPlayScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const count = route.params?.count ?? 10;
  const quiz = useQuiz(count);

  useEffect(() => {
    quiz.startQuiz();
  }, []);

  // --- FINISHED ---
  if (quiz.isFinished) {
    const percentage = Math.round((quiz.score / quiz.totalQuestions) * 100);
    const emoji =
      percentage >= 80 ? '🏆' : percentage >= 50 ? '👍' : '📚';

    return (
      <ScreenContainer>
        <Animated.View
          entering={FadeInDown.duration(500)}
          style={styles.resultContainer}>
          <Text style={styles.resultEmoji}>{emoji}</Text>
          <Text style={styles.resultTitle}>Results</Text>
          <Text style={styles.resultScore}>
            {quiz.score} / {quiz.totalQuestions}
          </Text>
          <Text style={styles.resultPercent}>{percentage}%</Text>

          <GlassCard style={styles.statsCard}>
            <View style={styles.statsInner}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{quiz.score}</Text>
                <Text style={styles.statLabel}>Correct</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{quiz.bestStreak}</Text>
                <Text style={styles.statLabel}>Best Streak</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{quiz.totalQuestions}</Text>
                <Text style={styles.statLabel}>Questions</Text>
              </View>
            </View>
          </GlassCard>

          <View style={styles.resultActions}>
            <AnimatedPressable
              onPress={quiz.startQuiz}
              scaleDown={0.95}
              style={{flex: 1}}>
              <LinearGradient
                colors={[colors.primary, colors.primaryDark]}
                style={styles.actionBtn}>
                <Text style={styles.actionBtnText}>Play Again</Text>
              </LinearGradient>
            </AnimatedPressable>
            <AnimatedPressable
              onPress={() => navigation.goBack()}
              scaleDown={0.95}
              style={{flex: 1}}>
              <View style={styles.secondaryBtn}>
                <Text style={styles.secondaryBtnText}>Menu</Text>
              </View>
            </AnimatedPressable>
          </View>
        </Animated.View>
      </ScreenContainer>
    );
  }

  // --- ACTIVE QUIZ ---
  if (!quiz.isActive || !quiz.currentQuestion) {
    return (
      <ScreenContainer>
        <View style={styles.loading}>
          <Text style={typography.h2}>Loading...</Text>
        </View>
      </ScreenContainer>
    );
  }

  const q = quiz.currentQuestion;
  const isAnswered = quiz.answered !== null;

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={styles.quizHeader}>
        <AnimatedPressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>‹</Text>
        </AnimatedPressable>
        <View style={styles.progressInfo}>
          <Text style={styles.progressText}>
            {quiz.currentIndex + 1} / {quiz.totalQuestions}
          </Text>
          <Text style={styles.scoreLabel}>Score: {quiz.score}</Text>
        </View>
      </View>

      {/* Progress bar */}
      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            {
              width: `${((quiz.currentIndex + 1) / quiz.totalQuestions) * 100}%`,
            },
          ]}
        />
      </View>

      {quiz.streak >= 3 && (
        <Animated.Text entering={FadeIn} style={styles.streakBadge}>
          🔥 Streak: {quiz.streak}
        </Animated.Text>
      )}

      {/* Question */}
      <Animated.View
        entering={FadeInDown.duration(300)}
        key={quiz.currentIndex}
        style={styles.questionArea}>
        <GlassCard elevated style={styles.questionCard}>
          <View style={styles.questionInner}>
            <Text style={styles.questionText}>{q.question}</Text>
          </View>
        </GlassCard>

        {/* Options */}
        <View style={styles.options}>
          {q.options.map((option, i) => {
            let bgColor: string = colors.glass;
            let borderColor: string = colors.glassBorder;
            let textColor: string = colors.textPrimary;

            if (isAnswered) {
              if (i === q.correct) {
                bgColor = colors.success + '30';
                borderColor = colors.success;
                textColor = colors.success;
              } else if (i === quiz.answered) {
                bgColor = colors.danger + '30';
                borderColor = colors.danger;
                textColor = colors.danger;
              }
            }

            return (
              <AnimatedPressable
                key={i}
                onPress={() => quiz.answerQuestion(i)}
                disabled={isAnswered}
                scaleDown={0.97}>
                <View
                  style={[
                    styles.optionBtn,
                    {backgroundColor: bgColor, borderColor},
                  ]}>
                  <Text style={[styles.optionText, {color: textColor}]}>
                    {option}
                  </Text>
                </View>
              </AnimatedPressable>
            );
          })}
        </View>

        {/* Explanation + Next */}
        {isAnswered && (
          <Animated.View entering={FadeInDown.delay(200).duration(300)}>
            <GlassCard style={styles.explanationCard}>
              <View style={styles.explanationInner}>
                <Text style={styles.explanationText}>{q.explanation}</Text>
              </View>
            </GlassCard>

            <AnimatedPressable onPress={quiz.nextQuestion} scaleDown={0.95}>
              <LinearGradient
                colors={[colors.primary, colors.primaryDark]}
                style={styles.nextBtn}>
                <Text style={styles.nextBtnText}>
                  {quiz.currentIndex + 1 < quiz.totalQuestions
                    ? 'Next Question'
                    : 'Results'}
                </Text>
              </LinearGradient>
            </AnimatedPressable>
          </Animated.View>
        )}
      </Animated.View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quizHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.glass,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backText: {
    fontSize: 24,
    color: colors.textPrimary,
  },
  progressInfo: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressText: {
    ...typography.h3,
  },
  scoreLabel: {
    ...typography.h3,
    color: colors.textAccent,
  },
  progressTrack: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 2,
    marginTop: spacing.sm,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  streakBadge: {
    ...typography.caption,
    color: colors.warning,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  questionArea: {
    flex: 1,
    gap: spacing.md,
  },
  questionCard: {
    overflow: 'hidden',
  },
  questionInner: {
    padding: spacing.lg,
  },
  questionText: {
    ...typography.h3,
    lineHeight: 28,
    textAlign: 'center',
  },
  options: {
    gap: spacing.sm,
  },
  optionBtn: {
    borderRadius: radius.lg,
    borderWidth: 1.5,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  optionText: {
    ...typography.body,
    fontWeight: '600',
    textAlign: 'center',
  },
  explanationCard: {
    overflow: 'hidden',
  },
  explanationInner: {
    padding: spacing.md,
  },
  explanationText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  nextBtn: {
    borderRadius: radius.xl,
    paddingVertical: spacing.md,
    alignItems: 'center',
    ...elevation.md,
  },
  nextBtnText: {
    ...typography.h3,
    color: colors.white,
  },
  // Results
  resultContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  resultEmoji: {
    fontSize: 64,
  },
  resultTitle: {
    ...typography.h1,
  },
  resultScore: {
    ...typography.hero,
    color: colors.textAccent,
  },
  resultPercent: {
    ...typography.h2,
    color: colors.textMuted,
  },
  statsCard: {
    overflow: 'hidden',
    width: '100%',
  },
  statsInner: {
    flexDirection: 'row',
    padding: spacing.lg,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
  },
  statValue: {
    ...typography.h2,
    color: colors.textAccent,
  },
  statLabel: {
    ...typography.micro,
    color: colors.textMuted,
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.glassBorder,
  },
  resultActions: {
    flexDirection: 'row',
    gap: spacing.md,
    width: '100%',
    marginTop: spacing.md,
  },
  actionBtn: {
    borderRadius: radius.xl,
    paddingVertical: spacing.md,
    alignItems: 'center',
    ...elevation.md,
  },
  actionBtnText: {
    ...typography.h3,
    color: colors.white,
  },
  secondaryBtn: {
    borderRadius: radius.xl,
    paddingVertical: spacing.md,
    alignItems: 'center',
    backgroundColor: colors.glass,
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },
  secondaryBtnText: {
    ...typography.h3,
    color: colors.textSecondary,
  },
});
