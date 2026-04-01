import React, {useState} from 'react';
import {View, Text, ScrollView, StyleSheet} from 'react-native';
import Animated, {FadeInDown} from 'react-native-reanimated';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Ionicons';
import {ScreenContainer} from '@/components/layout/ScreenContainer';
import {AnimatedPressable} from '@/components/ui/AnimatedPressable';
import {GradientBackground} from '@/components/ui/GradientBackground';
import {
  colors,
  typography,
  spacing,
  radius,
  elevation,
  subjectColors,
  subjectLightColors,
  subjectGradients,
} from '@/theme';
import type {QuizStackParamList} from '@/navigation/AppNavigator';
import type {Difficulty} from '@/types';

type Props = NativeStackScreenProps<QuizStackParamList, 'QuizHome'>;

interface SubjectOption {
  key: 'math' | 'physics' | 'chemistry';
  label: string;
  icon: string;
}

const subjectOptions: SubjectOption[] = [
  {key: 'math', label: 'Math', icon: 'calculator-outline'},
  {key: 'physics', label: 'Physics', icon: 'planet-outline'},
  {key: 'chemistry', label: 'Chemistry', icon: 'flask-outline'},
];

interface DifficultyOption {
  key: Difficulty;
  label: string;
  count: number;
}

const difficultyOptions: DifficultyOption[] = [
  {key: 'easy', label: 'Easy', count: 5},
  {key: 'medium', label: 'Medium', count: 10},
  {key: 'hard', label: 'Hard', count: 15},
];

export const QuizScreen: React.FC<Props> = ({navigation}) => {
  const [selectedDifficulty, setSelectedDifficulty] =
    useState<Difficulty>('medium');

  const handleQuickPlay = () => {
    navigation.navigate('QuizPlay', {
      subject: undefined,
      difficulty: 'medium',
      mode: 'normal',
    });
  };

  const handleSubjectPlay = (subject: string) => {
    navigation.navigate('QuizPlay', {
      subject,
      difficulty: selectedDifficulty,
      mode: 'normal',
    });
  };

  const handleLightningRound = () => {
    navigation.navigate('QuizPlay', {
      subject: undefined,
      difficulty: 'medium',
      mode: 'lightning',
    });
  };

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <Animated.View entering={FadeInDown.delay(0).duration(500)}>
          <Text style={styles.title}>Quiz</Text>
          <Text style={styles.subtitle}>Test Your Knowledge</Text>
        </Animated.View>

        {/* Quick Play */}
        <Animated.View entering={FadeInDown.delay(100).duration(500)}>
          <AnimatedPressable onPress={handleQuickPlay}>
            <GradientBackground
              colors={[colors.primary, '#FB7185']}
              style={styles.quickPlayCard}>
              <View style={styles.quickPlayContent}>
                <View style={styles.quickPlayText}>
                  <Text style={styles.quickPlayTitle}>Quick Play</Text>
                  <Text style={styles.quickPlaySubtitle}>
                    10 random questions across all subjects
                  </Text>
                </View>
                <View style={styles.quickPlayIcon}>
                  <Icon name="play" size={28} color="rgba(255,255,255,0.9)" />
                </View>
              </View>
            </GradientBackground>
          </AnimatedPressable>
        </Animated.View>

        {/* By Subject */}
        <Animated.View entering={FadeInDown.delay(200).duration(500)}>
          <Text style={styles.sectionTitle}>By Subject</Text>
        </Animated.View>

        <View style={styles.subjectsRow}>
          {subjectOptions.map((subject, index) => {
            const subjectColor = subjectColors[subject.key];
            const lightColor = subjectLightColors[subject.key];
            return (
              <Animated.View
                key={subject.key}
                entering={FadeInDown.delay(300 + index * 80).duration(400)}
                style={styles.subjectCardWrapper}>
                <AnimatedPressable
                  onPress={() => handleSubjectPlay(subject.key)}
                  style={[styles.subjectCard, {backgroundColor: lightColor}]}>
                  <View
                    style={[
                      styles.subjectIconContainer,
                      {backgroundColor: subjectColor},
                    ]}>
                    <Icon
                      name={subject.icon}
                      size={24}
                      color={colors.white}
                    />
                  </View>
                  <Text
                    style={[styles.subjectLabel, {color: subjectColor}]}
                    numberOfLines={1}>
                    {subject.label}
                  </Text>
                </AnimatedPressable>
              </Animated.View>
            );
          })}
        </View>

        {/* Difficulty */}
        <Animated.View entering={FadeInDown.delay(550).duration(500)}>
          <Text style={styles.sectionTitle}>Difficulty</Text>
          <View style={styles.difficultyRow}>
            {difficultyOptions.map(option => {
              const isSelected = selectedDifficulty === option.key;
              return (
                <AnimatedPressable
                  key={option.key}
                  onPress={() => setSelectedDifficulty(option.key)}
                  style={[
                    styles.difficultyPill,
                    isSelected
                      ? styles.difficultyPillSelected
                      : styles.difficultyPillDefault,
                  ]}>
                  <Text
                    style={[
                      styles.difficultyLabel,
                      {
                        color: isSelected
                          ? colors.white
                          : colors.textSecondary,
                      },
                    ]}>
                    {option.label}
                  </Text>
                  <Text
                    style={[
                      styles.difficultyCount,
                      {
                        color: isSelected
                          ? 'rgba(255,255,255,0.8)'
                          : colors.textMuted,
                      },
                    ]}>
                    {option.count}q
                  </Text>
                </AnimatedPressable>
              );
            })}
          </View>
        </Animated.View>

        {/* Lightning Round */}
        <Animated.View entering={FadeInDown.delay(650).duration(500)}>
          <AnimatedPressable onPress={handleLightningRound}>
            <GradientBackground
              colors={[colors.goldDark, colors.gold]}
              style={styles.lightningCard}>
              <View style={styles.lightningContent}>
                <View style={styles.lightningText}>
                  <Text style={styles.lightningTitle}>Lightning Round</Text>
                  <Text style={styles.lightningSubtitle}>
                    10 questions with a 10-second timer per question
                  </Text>
                </View>
                <View style={styles.lightningIcon}>
                  <Icon name="flash" size={28} color="rgba(255,255,255,0.9)" />
                </View>
              </View>
            </GradientBackground>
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
  title: {
    ...typography.h1,
    color: colors.textPrimary,
    marginTop: spacing.md,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  quickPlayCard: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    ...elevation.md,
    marginBottom: spacing.md,
  },
  quickPlayContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quickPlayText: {
    flex: 1,
    marginRight: spacing.md,
  },
  quickPlayTitle: {
    ...typography.h2,
    color: colors.white,
    marginBottom: spacing.xs,
  },
  quickPlaySubtitle: {
    ...typography.bodySmall,
    color: 'rgba(255,255,255,0.85)',
  },
  quickPlayIcon: {
    width: 56,
    height: 56,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  subjectsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  subjectCardWrapper: {
    flex: 1,
  },
  subjectCard: {
    borderRadius: radius.lg,
    padding: spacing.md,
    alignItems: 'center',
    ...elevation.sm,
  },
  subjectIconContainer: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  subjectLabel: {
    ...typography.bodySemibold,
    fontSize: 14,
  },
  difficultyRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  difficultyPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    gap: spacing.xs,
  },
  difficultyPillDefault: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  difficultyPillSelected: {
    backgroundColor: colors.primary,
  },
  difficultyLabel: {
    ...typography.bodySemibold,
    fontSize: 14,
  },
  difficultyCount: {
    ...typography.caption,
  },
  lightningCard: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    ...elevation.md,
    marginTop: spacing.lg,
  },
  lightningContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lightningText: {
    flex: 1,
    marginRight: spacing.md,
  },
  lightningTitle: {
    ...typography.h2,
    color: colors.white,
    marginBottom: spacing.xs,
  },
  lightningSubtitle: {
    ...typography.bodySmall,
    color: 'rgba(255,255,255,0.85)',
  },
  lightningIcon: {
    width: 56,
    height: 56,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomSpacer: {
    height: spacing.xl,
  },
});
