import React, {useEffect, useMemo} from 'react';
import {View, Text, ScrollView, StyleSheet} from 'react-native';
import Animated, {FadeInDown, FadeIn} from 'react-native-reanimated';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Ionicons';
import {ScreenContainer} from '@/components/layout/ScreenContainer';
import {Card} from '@/components/ui/Card';
import {Badge} from '@/components/ui/Badge';
import {FormulaText} from '@/components/ui/FormulaText';
import {AnimatedPressable} from '@/components/ui/AnimatedPressable';
import {useProgress} from '@/hooks/useProgress';
import {allFormulas} from '@/data/formulas';
import {
  colors,
  typography,
  spacing,
  radius,
  subjectColors,
  subjectLightColors,
} from '@/theme';
import type {FormulasStackParamList} from '@/navigation/AppNavigator';
import type {Formula} from '@/types';

type Props = NativeStackScreenProps<FormulasStackParamList, 'FormulaDetail'>;

const subjectLabels: Record<string, string> = {
  math: 'Mathematics',
  physics: 'Physics',
  chemistry: 'Chemistry',
};

export const FormulaDetailScreen: React.FC<Props> = ({navigation, route}) => {
  const {formulaId} = route.params;
  const {viewFormula} = useProgress();

  const formula = useMemo(
    () => allFormulas.find(f => f.id === formulaId),
    [formulaId],
  );

  const relatedFormulas = useMemo(() => {
    if (!formula) {
      return [];
    }
    return allFormulas.filter(f => formula.relatedIds.includes(f.id));
  }, [formula]);

  useEffect(() => {
    viewFormula(formulaId);
  }, [formulaId, viewFormula]);

  if (!formula) {
    return (
      <ScreenContainer>
        <View style={styles.headerRow}>
          <AnimatedPressable
            onPress={() => navigation.goBack()}
            style={styles.backButton}>
            <Icon name="arrow-back" size={24} color={colors.textPrimary} />
          </AnimatedPressable>
        </View>
        <View style={styles.notFoundContainer}>
          <Text style={styles.notFoundText}>Formula not found</Text>
        </View>
      </ScreenContainer>
    );
  }

  const color = subjectColors[formula.subject];
  const lightColor = subjectLightColors[formula.subject];

  return (
    <ScreenContainer>
      <View style={styles.headerRow}>
        <AnimatedPressable
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Icon name="arrow-back" size={24} color={colors.textPrimary} />
        </AnimatedPressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Title and Badge */}
        <Animated.View entering={FadeIn.duration(400)}>
          <Text style={styles.formulaName}>{formula.name}</Text>
          <Badge
            label={subjectLabels[formula.subject] ?? formula.subject}
            color={color}
            backgroundColor={lightColor}
            style={styles.badge}
          />
        </Animated.View>

        {/* Large Formula Display */}
        <Animated.View entering={FadeInDown.delay(100).duration(400)}>
          <Card
            variant="tinted"
            tintColor={lightColor}
            style={styles.formulaCard}>
            <View style={styles.formulaCenter}>
              <FormulaText
                expression={formula.expression}
                size="large"
                style={{color}}
              />
            </View>
          </Card>
        </Animated.View>

        {/* Variables Section */}
        <Animated.View entering={FadeInDown.delay(200).duration(400)}>
          <Text style={styles.sectionTitle}>Variables</Text>
          <Card style={styles.variablesCard}>
            {formula.variables.map((variable, index) => (
              <View
                key={variable.symbol}
                style={[
                  styles.variableRow,
                  index < formula.variables.length - 1 && styles.variableBorder,
                ]}>
                <View
                  style={[styles.symbolContainer, {backgroundColor: lightColor}]}>
                  <Text style={[styles.symbolText, {color}]}>
                    {variable.symbol}
                  </Text>
                </View>
                <View style={styles.variableInfo}>
                  <Text style={styles.variableName}>{variable.name}</Text>
                  {variable.unit ? (
                    <Text style={styles.variableUnit}>{variable.unit}</Text>
                  ) : null}
                </View>
              </View>
            ))}
          </Card>
        </Animated.View>

        {/* Description Section */}
        <Animated.View entering={FadeInDown.delay(300).duration(400)}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Card>
            <Text style={styles.bodyText}>{formula.description}</Text>
          </Card>
        </Animated.View>

        {/* When to Use Section */}
        <Animated.View entering={FadeInDown.delay(400).duration(400)}>
          <Text style={styles.sectionTitle}>When to Use</Text>
          <Card>
            <View style={styles.iconTextRow}>
              <Icon
                name="bulb-outline"
                size={20}
                color={colors.warning}
                style={styles.sectionIcon}
              />
              <Text style={[styles.bodyText, styles.flex1]}>
                {formula.whenToUse}
              </Text>
            </View>
          </Card>
        </Animated.View>

        {/* Example Section */}
        {formula.example ? (
          <Animated.View entering={FadeInDown.delay(500).duration(400)}>
            <Text style={styles.sectionTitle}>Example</Text>
            <Card>
              <View style={styles.exampleSection}>
                <Text style={styles.exampleLabel}>Problem</Text>
                <Text style={styles.bodyText}>{formula.example.problem}</Text>
              </View>
              <View style={styles.exampleDivider} />
              <View style={styles.exampleSection}>
                <Text style={styles.exampleLabel}>Solution</Text>
                <Text style={styles.bodyText}>{formula.example.solution}</Text>
              </View>
            </Card>
          </Animated.View>
        ) : null}

        {/* Related Formulas */}
        {relatedFormulas.length > 0 ? (
          <Animated.View entering={FadeInDown.delay(600).duration(400)}>
            <Text style={styles.sectionTitle}>Related Formulas</Text>
            <View style={styles.relatedRow}>
              {relatedFormulas.map(related => {
                const relatedColor = subjectColors[related.subject];
                const relatedLightColor = subjectLightColors[related.subject];
                return (
                  <AnimatedPressable
                    key={related.id}
                    onPress={() =>
                      navigation.push('FormulaDetail', {
                        formulaId: related.id,
                      })
                    }
                    style={[
                      styles.relatedChip,
                      {backgroundColor: relatedLightColor},
                    ]}>
                    <Text
                      style={[styles.relatedChipText, {color: relatedColor}]}
                      numberOfLines={1}>
                      {related.name}
                    </Text>
                    <Icon
                      name="arrow-forward"
                      size={14}
                      color={relatedColor}
                    />
                  </AnimatedPressable>
                );
              })}
            </View>
          </Animated.View>
        ) : null}

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingBottom: spacing['2xl'],
  },
  formulaName: {
    ...typography.h1,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  badge: {
    marginBottom: spacing.lg,
  },
  formulaCard: {
    marginBottom: spacing.md,
    paddingVertical: spacing.xl,
  },
  formulaCenter: {
    alignItems: 'center',
  },
  sectionTitle: {
    ...typography.h4,
    color: colors.textPrimary,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  variablesCard: {
    paddingVertical: spacing.sm,
  },
  variableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
  },
  variableBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  symbolContainer: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  symbolText: {
    ...typography.bodySemibold,
    fontStyle: 'italic',
  },
  variableInfo: {
    flex: 1,
  },
  variableName: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
  },
  variableUnit: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  bodyText: {
    ...typography.body,
    color: colors.textPrimary,
    lineHeight: 24,
  },
  iconTextRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  sectionIcon: {
    marginRight: spacing.sm,
    marginTop: 2,
  },
  flex1: {
    flex: 1,
  },
  exampleSection: {
    paddingVertical: spacing.xs,
  },
  exampleLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: spacing.xs,
  },
  exampleDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },
  relatedRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  relatedChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    gap: spacing.xs,
  },
  relatedChipText: {
    ...typography.caption,
    fontWeight: '600',
    fontSize: 14,
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFoundText: {
    ...typography.h3,
    color: colors.textSecondary,
  },
  bottomSpacer: {
    height: spacing.xl,
  },
});
