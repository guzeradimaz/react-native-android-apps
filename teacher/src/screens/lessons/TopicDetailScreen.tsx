import React, {useMemo} from 'react';
import {View, Text, ScrollView, StyleSheet} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Ionicons';
import {ScreenContainer} from '@/components/layout/ScreenContainer';
import {AnimatedPressable} from '@/components/ui/AnimatedPressable';
import {Badge} from '@/components/ui/Badge';
import {Card} from '@/components/ui/Card';
import {FormulaText} from '@/components/ui/FormulaText';
import {GradientBackground} from '@/components/ui/GradientBackground';
import {useProgress} from '@/hooks/useProgress';
import {chapters} from '@/data/chapters';
import {
  colors,
  typography,
  spacing,
  radius,
  subjectColors,
  subjectLightColors,
  subjectGradients,
} from '@/theme';
import type {LessonsStackParamList} from '@/navigation/AppNavigator';
import type {Subject} from '@/types';

type Props = NativeStackScreenProps<LessonsStackParamList, 'TopicDetail'>;

export const TopicDetailScreen: React.FC<Props> = ({navigation, route}) => {
  const {topicId, chapterId, subject} = route.params;
  const {isTopicCompleted, completeTopic} = useProgress();

  const chapter = useMemo(
    () => chapters.find(c => c.id === chapterId),
    [chapterId],
  );

  const topic = useMemo(
    () => chapter?.topics.find(t => t.id === topicId),
    [chapter, topicId],
  );

  const subjectColor = subjectColors[subject as Subject] ?? colors.primary;
  const subjectBg =
    subjectLightColors[subject as Subject] ?? colors.primaryLight;
  const gradient = subjectGradients[subject as Subject] ?? ['#F43F5E', '#FB7185'];

  const subjectLabel =
    subject.charAt(0).toUpperCase() + subject.slice(1);

  const completed = isTopicCompleted(topicId);

  if (!topic) {
    return (
      <ScreenContainer>
        <Text style={styles.errorText}>Topic not found</Text>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <AnimatedPressable
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Icon name="arrow-back" size={24} color={colors.textPrimary} />
        </AnimatedPressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <Badge
          label={subjectLabel}
          color={subjectColor}
          backgroundColor={subjectBg}
          style={styles.badge}
        />

        <Text style={styles.title}>{topic.title}</Text>
        <Text style={styles.caption}>
          <Icon name="time-outline" size={12} color={colors.textMuted} />{' '}
          {topic.readTimeMin} min read
        </Text>

        {/* Theory Section */}
        <Text style={styles.sectionTitle}>Theory</Text>
        <Card style={styles.sectionCard}>
          <Text style={styles.theoryText}>{topic.theory}</Text>
        </Card>

        {/* Key Formula Section */}
        {topic.keyFormula && (
          <>
            <Text style={styles.sectionTitle}>Key Formula</Text>
            <Card style={styles.sectionCard}>
              <View style={styles.formulaContainer}>
                <FormulaText
                  expression={topic.keyFormula.expression}
                  size="large"
                />
              </View>
              <View style={styles.variablesList}>
                {topic.keyFormula.variables.map((v, i) => (
                  <View key={i} style={styles.variableRow}>
                    <Text style={styles.variableSymbol}>{v.symbol}</Text>
                    <Text style={styles.variableMeaning}>{v.meaning}</Text>
                  </View>
                ))}
              </View>
            </Card>
          </>
        )}

        {/* Example Section */}
        {topic.example && (
          <>
            <Text style={styles.sectionTitle}>Example</Text>
            <Card style={styles.sectionCard}>
              <Text style={styles.exampleLabel}>Problem</Text>
              <Text style={styles.exampleText}>{topic.example.problem}</Text>

              <View style={styles.divider} />

              {topic.example.steps.map((step, i) => (
                <View key={i} style={styles.stepRow}>
                  <View style={[styles.stepNumber, {backgroundColor: subjectBg}]}>
                    <Text style={[styles.stepNumberText, {color: subjectColor}]}>
                      {i + 1}
                    </Text>
                  </View>
                  <Text style={styles.stepText}>{step}</Text>
                </View>
              ))}

              <View style={styles.divider} />

              <Text style={styles.exampleLabel}>Answer</Text>
              <Text style={[styles.answerText, {color: subjectColor}]}>
                {topic.example.answer}
              </Text>
            </Card>
          </>
        )}

        {/* Fun Fact Section */}
        <Text style={styles.sectionTitle}>Fun Fact</Text>
        <Card variant="tinted" tintColor={colors.primaryLight} style={styles.sectionCard}>
          <View style={styles.funFactRow}>
            <Icon name="bulb-outline" size={20} color={colors.primary} />
            <Text style={styles.funFactText}>{topic.funFact}</Text>
          </View>
        </Card>

        {/* Mark as Complete Button */}
        <View style={styles.buttonContainer}>
          {completed ? (
            <AnimatedPressable
              style={styles.completedButton}
              onPress={() => {}}>
              <Icon name="checkmark-circle" size={20} color={colors.white} />
              <Text style={styles.completedButtonText}>Completed</Text>
            </AnimatedPressable>
          ) : (
            <AnimatedPressable onPress={() => completeTopic(topicId)}>
              <GradientBackground
                colors={gradient}
                style={styles.completeButton}>
                <Icon name="checkmark-circle-outline" size={20} color={colors.white} />
                <Text style={styles.completeButtonText}>Mark as Complete</Text>
              </GradientBackground>
            </AnimatedPressable>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingBottom: spacing['3xl'],
  },
  badge: {
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  caption: {
    ...typography.caption,
    color: colors.textMuted,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  sectionCard: {
    marginBottom: spacing.sm,
  },
  theoryText: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 26,
  },
  formulaContainer: {
    alignItems: 'center',
    paddingVertical: spacing.md,
    backgroundColor: colors.background,
    borderRadius: radius.md,
    marginBottom: spacing.md,
  },
  variablesList: {
    gap: spacing.sm,
  },
  variableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  variableSymbol: {
    ...typography.bodySemibold,
    color: colors.textPrimary,
    fontStyle: 'italic',
    width: 32,
  },
  variableMeaning: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    flex: 1,
  },
  exampleLabel: {
    ...typography.bodySemibold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  exampleText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  stepNumberText: {
    ...typography.caption,
    fontWeight: '700',
  },
  stepText: {
    ...typography.body,
    color: colors.textSecondary,
    flex: 1,
  },
  answerText: {
    ...typography.bodySemibold,
    fontSize: 18,
  },
  funFactRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  funFactText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    flex: 1,
    lineHeight: 22,
  },
  buttonContainer: {
    marginTop: spacing.lg,
  },
  completeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: 16,
    borderRadius: radius.lg,
  },
  completeButtonText: {
    ...typography.button,
    color: colors.white,
  },
  completedButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: 16,
    borderRadius: radius.lg,
    backgroundColor: colors.textMuted,
  },
  completedButtonText: {
    ...typography.button,
    color: colors.white,
  },
  errorText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
