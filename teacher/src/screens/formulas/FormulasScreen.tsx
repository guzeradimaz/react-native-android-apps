import React, {useState, useMemo, useCallback} from 'react';
import {View, Text, ScrollView, StyleSheet} from 'react-native';
import Animated, {FadeInDown} from 'react-native-reanimated';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {ScreenContainer} from '@/components/layout/ScreenContainer';
import {SearchInput} from '@/components/ui/SearchInput';
import {SubjectChip} from '@/components/ui/SubjectChip';
import {FormulaCard} from '@/components/cards/FormulaCard';
import {EmptyState} from '@/components/ui/EmptyState';
import {useSearch} from '@/hooks/useSearch';
import {allFormulas} from '@/data/formulas';
import {colors, typography, spacing} from '@/theme';
import type {FormulasStackParamList} from '@/navigation/AppNavigator';
import type {Formula, Subject} from '@/types';

type Props = NativeStackScreenProps<FormulasStackParamList, 'FormulasList'>;

type FilterOption = 'all' | Subject;

const filters: {key: FilterOption; label: string}[] = [
  {key: 'all', label: 'All'},
  {key: 'math', label: 'Math'},
  {key: 'physics', label: 'Physics'},
  {key: 'chemistry', label: 'Chemistry'},
];

function searchFormula(formula: Formula, queryText: string): boolean {
  const lower = queryText.toLowerCase();
  return (
    formula.name.toLowerCase().includes(lower) ||
    formula.expression.toLowerCase().includes(lower) ||
    formula.category.toLowerCase().includes(lower)
  );
}

interface FormulaGroup {
  category: string;
  formulas: Formula[];
}

function groupByCategory(formulas: Formula[]): FormulaGroup[] {
  const map = new Map<string, Formula[]>();
  for (const f of formulas) {
    const existing = map.get(f.category);
    if (existing) {
      existing.push(f);
    } else {
      map.set(f.category, [f]);
    }
  }
  const groups: FormulaGroup[] = [];
  map.forEach((value, key) => {
    groups.push({category: key, formulas: value});
  });
  return groups;
}

export const FormulasScreen: React.FC<Props> = ({navigation}) => {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('all');

  const subjectFiltered = useMemo(() => {
    if (selectedFilter === 'all') {
      return allFormulas;
    }
    return allFormulas.filter(f => f.subject === selectedFilter);
  }, [selectedFilter]);

  const {query, setQuery, results} = useSearch<Formula>(
    subjectFiltered,
    searchFormula,
  );

  const groups = useMemo(() => groupByCategory(results), [results]);

  const handleFormulaPress = useCallback(
    (formulaId: string) => {
      navigation.navigate('FormulaDetail', {formulaId});
    },
    [navigation],
  );

  const hasResults = groups.length > 0;

  let animIndex = 0;

  return (
    <ScreenContainer>
      <Text style={styles.title}>Formulas</Text>

      <SearchInput
        value={query}
        onChangeText={setQuery}
        placeholder="Search formulas..."
        style={styles.searchInput}
      />

      <View style={styles.filtersRow}>
        {filters.map(f => (
          <SubjectChip
            key={f.key}
            subject={f.key}
            label={f.label}
            selected={selectedFilter === f.key}
            onPress={() => setSelectedFilter(f.key)}
          />
        ))}
      </View>

      {hasResults ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {groups.map(group => {
            const groupDelay = animIndex;
            animIndex += 1;
            return (
              <View key={group.category} style={styles.groupContainer}>
                <Animated.View
                  entering={FadeInDown.delay(groupDelay * 80).duration(400)}>
                  <Text style={styles.categoryHeader}>{group.category}</Text>
                </Animated.View>
                {group.formulas.map(formula => {
                  const itemDelay = animIndex;
                  animIndex += 1;
                  return (
                    <Animated.View
                      key={formula.id}
                      entering={FadeInDown.delay(itemDelay * 80).duration(400)}>
                      <FormulaCard
                        formula={formula}
                        onPress={() => handleFormulaPress(formula.id)}
                      />
                    </Animated.View>
                  );
                })}
              </View>
            );
          })}
          <View style={styles.bottomSpacer} />
        </ScrollView>
      ) : (
        <EmptyState
          icon="search-outline"
          title="No Formulas Found"
          message="Try adjusting your search or filter to find what you're looking for."
        />
      )}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  title: {
    ...typography.h1,
    color: colors.textPrimary,
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  searchInput: {
    marginBottom: spacing.md,
  },
  filtersRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  scrollContent: {
    paddingBottom: spacing['2xl'],
  },
  groupContainer: {
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  categoryHeader: {
    ...typography.h4,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  bottomSpacer: {
    height: spacing.xl,
  },
});
