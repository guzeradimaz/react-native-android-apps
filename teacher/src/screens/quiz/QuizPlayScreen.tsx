import React, {useMemo, useEffect, useCallback, useRef} from 'react';
import {View, Text, StyleSheet, ViewStyle} from 'react-native';
import Animated, {
  FadeInDown,
  FadeIn,
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Ionicons';
import {ScreenContainer} from '@/components/layout/ScreenContainer';
import {Card} from '@/components/ui/Card';
import {Badge} from '@/components/ui/Badge';
import {AnimatedPressable} from '@/components/ui/AnimatedPressable';
import {useQuiz} from '@/hooks/useQuiz';
import {getQuizQuestions} from '@/utils/quizEngine';
import {
  colors,
  typography,
  spacing,
  radius,
  elevation,
  subjectColors,
  subjectLightColors,
} from '@/theme';
import type {QuizStackParamList} from '@/navigation/AppNavigator';

type Props = NativeStackScreenProps<QuizStackParamList, 'QuizPlay'>;

const LIGHTNING_TIMER_SECONDS = 10;

const difficultyQuestionCount: Record<string, number> = {
  easy: 5,
  medium: 10,
  hard: 15,
};

const subjectLabels: Record<string, string> = {
  math: 'Math',
  physics: 'Physics',
  chemistry: 'Chemistry',
};

function getOptionLetter(index: number): string {
  return String.fromCharCode(65 + index);
}

export const QuizPlayScreen: React.FC<Props> = ({navigation, route}) => {
  const {subject, difficulty, mode} = route.params;

  const count = difficultyQuestionCount[difficulty] ?? 10;
  const questions = useMemo(
    () => getQuizQuestions(subject, difficulty, count),
    [subject, difficulty, count],
  );

  const {
    currentQuestion,
    currentIndex,
    totalQuestions,
    score,
    answers,
    isFinished,
    answerQuestion,
    nextQuestion,
    selectedAnswer,
    showResult,
  } = useQuiz(questions);

  const isLightning = mode === 'lightning';
  const timerProgress = useSharedValue(1);
  const timerRunningRef = useRef(false);
  const hasAutoAdvancedRef = useRef(false);

  const handleTimeUp = useCallback(() => {
    if (!showResult && currentQuestion && !hasAutoAdvancedRef.current) {
      hasAutoAdvancedRef.current = true;
      answerQuestion(-1);
    }
  }, [showResult, currentQuestion, answerQuestion]);

  // Timer for lightning mode
  useEffect(() => {
    if (!isLightning || !currentQuestion || showResult) {
      return;
    }

    hasAutoAdvancedRef.current = false;
    timerProgress.value = 1;
    timerRunningRef.current = true;

    timerProgress.value = withTiming(0, {
      duration: LIGHTNING_TIMER_SECONDS * 1000,
      easing: Easing.linear,
    });

    const timeout = setTimeout(() => {
      if (timerRunningRef.current) {
        timerRunningRef.current = false;
        handleTimeUp();
      }
    }, LIGHTNING_TIMER_SECONDS * 1000);

    return () => {
      timerRunningRef.current = false;
      clearTimeout(timeout);
    };
  }, [currentIndex, isLightning, currentQuestion, showResult, timerProgress, handleTimeUp]);

  // Stop timer when answer selected
  useEffect(() => {
    if (showResult && isLightning) {
      timerRunningRef.current = false;
      timerProgress.value = withTiming(timerProgress.value, {duration: 0});
    }
  }, [showResult, isLightning, timerProgress]);

  // Navigate to results when finished
  useEffect(() => {
    if (isFinished) {
      navigation.replace('QuizResult', {
        score,
        total: totalQuestions,
        subject: subject ?? 'mixed',
        answers: answers.map(a => ({
          questionId: a.questionId,
          selectedIndex: a.selectedIndex,
          correct: a.correct,
        })),
      });
    }
  }, [isFinished, navigation, score, totalQuestions, subject, answers]);

  const timerAnimatedStyle = useAnimatedStyle(() => ({
    width: `${timerProgress.value * 100}%`,
  }));

  const handleAnswerPress = useCallback(
    (index: number) => {
      if (showResult) {
        return;
      }
      if (isLightning) {
        timerRunningRef.current = false;
      }
      answerQuestion(index);
    },
    [showResult, isLightning, answerQuestion],
  );

  const handleNext = useCallback(() => {
    nextQuestion();
  }, [nextQuestion]);

  if (!currentQuestion || questions.length === 0) {
    return (
      <ScreenContainer>
        <View style={styles.topBar}>
          <AnimatedPressable
            onPress={() => navigation.goBack()}
            style={styles.backButton}>
            <Icon name="close" size={24} color={colors.textPrimary} />
          </AnimatedPressable>
        </View>
        <View style={styles.emptyContainer}>
          <Icon name="help-circle-outline" size={64} color={colors.textMuted} />
          <Text style={styles.emptyTitle}>No Questions Available</Text>
          <Text style={styles.emptyMessage}>
            There are no questions matching your criteria. Try different settings.
          </Text>
          <AnimatedPressable
            onPress={() => navigation.goBack()}
            style={styles.goBackButton}>
            <Text style={styles.goBackButtonText}>Go Back</Text>
          </AnimatedPressable>
        </View>
      </ScreenContainer>
    );
  }

  const subjectColor = subject
    ? subjectColors[subject as keyof typeof subjectColors] ?? colors.primary
    : colors.primary;
  const subjectLight = subject
    ? subjectLightColors[subject as keyof typeof subjectLightColors] ??
      colors.primaryLight
    : colors.primaryLight;
  const subjectLabel = subject
    ? subjectLabels[subject] ?? subject
    : 'Mixed';

  const isTimedOut = selectedAnswer === -1;

  return (
    <ScreenContainer>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <AnimatedPressable
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Icon name="close" size={24} color={colors.textPrimary} />
        </AnimatedPressable>
        <Text style={styles.questionCounter}>
          {currentIndex + 1}/{totalQuestions}
        </Text>
        <Badge
          label={subjectLabel}
          color={subjectColor}
          backgroundColor={subjectLight}
        />
        <View style={styles.scoreContainer}>
          <Icon name="star" size={16} color={colors.warning} />
          <Text style={styles.scoreText}>{score}</Text>
        </View>
      </View>

      {/* Lightning Timer */}
      {isLightning && (
        <View style={styles.timerContainer}>
          <Animated.View
            style={[
              styles.timerBar,
              {backgroundColor: subjectColor},
              timerAnimatedStyle,
            ]}
          />
        </View>
      )}

      {/* Question */}
      <Animated.View
        key={currentQuestion.id}
        entering={FadeIn.duration(300)}
        style={styles.questionContainer}>
        <Card style={styles.questionCard}>
          <Text style={styles.questionText}>{currentQuestion.question}</Text>
        </Card>
      </Animated.View>

      {/* Answer Options */}
      <View style={styles.optionsContainer}>
        {currentQuestion.options.map((option, index) => {
          let optionStyle: ViewStyle = styles.optionDefault;
          let optionTextColor: string = colors.textPrimary;
          let letterBgColor: string = colors.border;
          let letterTextColor: string = colors.textSecondary;

          if (showResult) {
            if (index === currentQuestion.correctIndex) {
              optionStyle = styles.optionCorrect;
              optionTextColor = colors.white;
              letterBgColor = 'rgba(255,255,255,0.3)';
              letterTextColor = colors.white;
            } else if (
              index === selectedAnswer &&
              selectedAnswer !== currentQuestion.correctIndex
            ) {
              optionStyle = styles.optionWrong;
              optionTextColor = colors.white;
              letterBgColor = 'rgba(255,255,255,0.3)';
              letterTextColor = colors.white;
            }
          }

          return (
            <Animated.View
              key={index}
              entering={FadeInDown.delay(index * 60).duration(300)}>
              <AnimatedPressable
                onPress={() => handleAnswerPress(index)}
                disabled={showResult}
                style={[styles.optionButton, optionStyle]}>
                <View style={[styles.optionLetter, {backgroundColor: letterBgColor}]}>
                  <Text
                    style={[styles.optionLetterText, {color: letterTextColor}]}>
                    {getOptionLetter(index)}
                  </Text>
                </View>
                <Text
                  style={[styles.optionText, {color: optionTextColor}]}
                  numberOfLines={3}>
                  {option}
                </Text>
                {showResult && index === currentQuestion.correctIndex && (
                  <Icon name="checkmark-circle" size={22} color={colors.white} />
                )}
                {showResult &&
                  index === selectedAnswer &&
                  selectedAnswer !== currentQuestion.correctIndex && (
                    <Icon name="close-circle" size={22} color={colors.white} />
                  )}
              </AnimatedPressable>
            </Animated.View>
          );
        })}
      </View>

      {/* Feedback and Next */}
      {showResult && (
        <Animated.View entering={FadeInDown.duration(300)} style={styles.feedbackContainer}>
          {isTimedOut ? (
            <View style={styles.feedbackRow}>
              <Icon name="time-outline" size={18} color={colors.warning} />
              <Text style={styles.feedbackTimeOut}>Time's up!</Text>
            </View>
          ) : selectedAnswer !== currentQuestion.correctIndex ? (
            <Text style={styles.explanationText}>
              {currentQuestion.explanation}
            </Text>
          ) : null}
          <AnimatedPressable onPress={handleNext} style={styles.nextButton}>
            <Text style={styles.nextButtonText}>
              {currentIndex + 1 >= totalQuestions ? 'See Results' : 'Next'}
            </Text>
            <Icon name="arrow-forward" size={18} color={colors.white} />
          </AnimatedPressable>
        </Animated.View>
      )}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  questionCounter: {
    ...typography.bodySemibold,
    color: colors.textPrimary,
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginLeft: 'auto',
  },
  scoreText: {
    ...typography.bodySemibold,
    color: colors.textPrimary,
  },
  timerContainer: {
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  timerBar: {
    height: '100%',
    borderRadius: 2,
  },
  questionContainer: {
    marginBottom: spacing.md,
  },
  questionCard: {
    paddingVertical: spacing.lg,
  },
  questionText: {
    ...typography.h3,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  optionsContainer: {
    gap: spacing.sm,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radius.lg,
    ...elevation.sm,
    gap: spacing.md,
  },
  optionDefault: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  optionCorrect: {
    backgroundColor: colors.success,
    borderWidth: 1,
    borderColor: colors.success,
  },
  optionWrong: {
    backgroundColor: colors.danger,
    borderWidth: 1,
    borderColor: colors.danger,
  },
  optionLetter: {
    width: 32,
    height: 32,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionLetterText: {
    ...typography.bodySemibold,
    fontSize: 14,
  },
  optionText: {
    ...typography.bodyMedium,
    flex: 1,
  },
  feedbackContainer: {
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  feedbackRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  feedbackTimeOut: {
    ...typography.bodySemibold,
    color: colors.warning,
  },
  explanationText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontStyle: 'italic',
    lineHeight: 20,
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.full,
    gap: spacing.sm,
    alignSelf: 'stretch',
  },
  nextButtonText: {
    ...typography.button,
    color: colors.white,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.md,
  },
  emptyTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  emptyMessage: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  goBackButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.full,
    marginTop: spacing.md,
  },
  goBackButtonText: {
    ...typography.button,
    color: colors.white,
  },
});
