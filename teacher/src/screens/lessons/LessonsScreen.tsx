import React, {useState, useMemo, useCallback} from 'react';
import {View, Text, FlatList, StyleSheet} from 'react-native';
import Animated, {FadeInDown} from 'react-native-reanimated';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {ScreenContainer} from '@/components/layout/ScreenContainer';
import {SubjectChip} from '@/components/ui/SubjectChip';
import {LessonCard} from '@/components/cards/LessonCard';
import {useProgress} from '@/hooks/useProgress';
import {chapters} from '@/data/chapters';
import {colors, typography, spacing} from '@/theme';
import type {LessonsStackParamList} from '@/navigation/AppNavigator';
import type {Chapter, Subject} from '@/types';

type Props = NativeStackScreenProps<LessonsStackParamList, 'LessonsList'>;

type FilterOption = 'all' | Subject;

const filters: {key: FilterOption; label: string}[] = [
  {key: 'all', label: 'All'},
  {key: 'math', label: 'Math'},
  {key: 'physics', label: 'Physics'},
  {key: 'chemistry', label: 'Chemistry'},
];

export const LessonsScreen: React.FC<Props> = ({navigation}) => {
  const [selected, setSelected] = useState<FilterOption>('all');
  const {progress} = useProgress();

  const filteredChapters = useMemo(() => {
    if (selected === 'all') {
      return chapters;
    }
    return chapters.filter(ch => ch.subject === selected);
  }, [selected]);

  const getCompletedCount = useCallback(
    (chapter: Chapter): number => {
      return chapter.topics.filter(t =>
        progress.completedTopics.includes(t.id),
      ).length;
    },
    [progress.completedTopics],
  );

  const renderItem = useCallback(
    ({item, index}: {item: Chapter; index: number}) => (
      <Animated.View entering={FadeInDown.delay(index * 80).duration(400)}>
        <LessonCard
          chapter={item}
          completedCount={getCompletedCount(item)}
          onPress={() =>
            navigation.navigate('Chapter', {
              chapterId: item.id,
              subject: item.subject,
            })
          }
        />
      </Animated.View>
    ),
    [getCompletedCount, navigation],
  );

  const keyExtractor = useCallback((item: Chapter) => item.id, []);

  return (
    <ScreenContainer>
      <Text style={styles.title}>Lessons</Text>

      <View style={styles.filtersRow}>
        {filters.map(f => (
          <SubjectChip
            key={f.key}
            subject={f.key}
            label={f.label}
            selected={selected === f.key}
            onPress={() => setSelected(f.key)}
          />
        ))}
      </View>

      <FlatList
        data={filteredChapters}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        showsVerticalScrollIndicator={false}
      />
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
  filtersRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  listContent: {
    paddingBottom: spacing['2xl'],
  },
  separator: {
    height: spacing.sm,
  },
});
