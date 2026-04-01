import React, {useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import {ScreenContainer} from '@/components/layout/ScreenContainer';
import {GlassCard} from '@/components/ui/GlassCard';
import {AnimatedPressable} from '@/components/ui/AnimatedPressable';
import {colors, radius, spacing, typography, elevation} from '@/theme';

const DIFFICULTIES = [
  {label: 'Easy', count: 5, emoji: '🟢', color: colors.success},
  {label: 'Medium', count: 10, emoji: '🟡', color: colors.warning},
  {label: 'Hard', count: 15, emoji: '🔴', color: colors.danger},
];

export function QuizScreen() {
  const navigation = useNavigation<any>();

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Quiz</Text>
        <Text style={styles.subtitle}>
          Test your knowledge of the animal world
        </Text>

        {/* Mode cards */}
        <AnimatedPressable
          onPress={() => navigation.navigate('QuizPlay', {count: 10, mode: 'mixed'})}
          scaleDown={0.97}>
          <LinearGradient
            colors={[colors.primary, colors.primaryDark]}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 1}}
            style={styles.mainCard}>
            <Text style={styles.mainEmoji}>🧠</Text>
            <Text style={styles.mainTitle}>Quick Play</Text>
            <Text style={styles.mainSubtitle}>
              10 random questions of various types
            </Text>
          </LinearGradient>
        </AnimatedPressable>

        <Text style={styles.sectionTitle}>Modes</Text>
        <View style={styles.modesGrid}>
          <AnimatedPressable
            onPress={() =>
              navigation.navigate('QuizPlay', {count: 10, mode: 'emoji'})
            }
            style={styles.modeCard}>
            <GlassCard elevated>
              <View style={styles.modeInner}>
                <Text style={styles.modeEmoji}>😺</Text>
                <Text style={styles.modeTitle}>Guess by Emoji</Text>
                <Text style={styles.modeDesc}>
                  Identify the animal by its emoji
                </Text>
              </View>
            </GlassCard>
          </AnimatedPressable>

          <AnimatedPressable
            onPress={() =>
              navigation.navigate('QuizPlay', {count: 10, mode: 'description'})
            }
            style={styles.modeCard}>
            <GlassCard elevated>
              <View style={styles.modeInner}>
                <Text style={styles.modeEmoji}>📖</Text>
                <Text style={styles.modeTitle}>By Description</Text>
                <Text style={styles.modeDesc}>
                  Guess the animal from a fun fact
                </Text>
              </View>
            </GlassCard>
          </AnimatedPressable>

          <AnimatedPressable
            onPress={() =>
              navigation.navigate('QuizPlay', {count: 10, mode: 'truefalse'})
            }
            style={styles.modeCard}>
            <GlassCard elevated>
              <View style={styles.modeInner}>
                <Text style={styles.modeEmoji}>✅</Text>
                <Text style={styles.modeTitle}>True or False</Text>
                <Text style={styles.modeDesc}>
                  Are these animal facts true?
                </Text>
              </View>
            </GlassCard>
          </AnimatedPressable>
        </View>

        <Text style={styles.sectionTitle}>Choose Difficulty</Text>
        <View style={styles.difficultyRow}>
          {DIFFICULTIES.map(d => (
            <AnimatedPressable
              key={d.label}
              onPress={() =>
                navigation.navigate('QuizPlay', {count: d.count, mode: 'mixed'})
              }
              style={styles.diffCard}>
              <GlassCard>
                <View style={styles.diffInner}>
                  <Text style={styles.diffEmoji}>{d.emoji}</Text>
                  <Text style={styles.diffLabel}>{d.label}</Text>
                  <Text style={[styles.diffCount, {color: d.color}]}>
                    {d.count} questions
                  </Text>
                </View>
              </GlassCard>
            </AnimatedPressable>
          ))}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingBottom: 120,
    gap: spacing.md,
  },
  title: {
    ...typography.h1,
    marginTop: spacing.md,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.textMuted,
  },
  mainCard: {
    borderRadius: radius['2xl'],
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.sm,
    ...elevation.lg,
  },
  mainEmoji: {
    fontSize: 48,
  },
  mainTitle: {
    ...typography.h2,
    color: colors.white,
  },
  mainSubtitle: {
    ...typography.bodySmall,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
  sectionTitle: {
    ...typography.h2,
    marginTop: spacing.sm,
  },
  modesGrid: {
    gap: spacing.sm,
  },
  modeCard: {
    overflow: 'hidden',
  },
  modeInner: {
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  modeEmoji: {
    fontSize: 32,
  },
  modeTitle: {
    ...typography.h3,
    flex: 1,
  },
  modeDesc: {
    ...typography.micro,
    color: colors.textMuted,
    flex: 1,
  },
  difficultyRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  diffCard: {
    flex: 1,
  },
  diffInner: {
    padding: spacing.md,
    alignItems: 'center',
    gap: spacing.xs,
  },
  diffEmoji: {
    fontSize: 24,
  },
  diffLabel: {
    ...typography.h3,
    fontSize: 14,
  },
  diffCount: {
    ...typography.micro,
  },
});
