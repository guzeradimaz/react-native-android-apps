import React, {useMemo, useCallback} from 'react';
import {View, Text, FlatList, StyleSheet} from 'react-native';
import Animated, {FadeInDown} from 'react-native-reanimated';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/Ionicons';
import {ScreenContainer} from '@/components/layout/ScreenContainer';
import {AnimatedPressable} from '@/components/ui/AnimatedPressable';
import {Badge} from '@/components/ui/Badge';
import {TopicCard} from '@/components/cards/TopicCard';
import {useProgress} from '@/hooks/useProgress';
import {chapters} from '@/data/chapters';
import {
  colors,
  typography,
  spacing,
  subjectColors,
  subjectLightColors,
} from '@/theme';
import type {LessonsStackParamList} from '@/navigation/AppNavigator';
import type {Topic, Subject} from '@/types';

type Props = NativeStackScreenProps<LessonsStackParamList, 'Chapter'>;

export const ChapterScreen: React.FC<Props> = ({navigation, route}) => {
  const {chapterId, subject} = route.params;
  const {isTopicCompleted} = useProgress();

  const chapter = useMemo(
    () => chapters.find(c => c.id === chapterId),
    [chapterId],
  );

  const subjectColor = subjectColors[subject as Subject] ?? colors.primary;
  const subjectBg = subjectLightColors[subject as Subject] ?? colors.primaryLight;

  const subjectLabel =
    subject.charAt(0).toUpperCase() + subject.slice(1);

  const renderItem = useCallback(
    ({item, index}: {item: Topic; index: number}) => (
      <Animated.View entering={FadeInDown.delay(index * 70).duration(400)}>
        <TopicCard
          topic={item}
          index={index}
          completed={isTopicCompleted(item.id)}
          subjectColor={subjectColor}
          onPress={() =>
            navigation.navigate('TopicDetail', {
              topicId: item.id,
              chapterId,
              subject,
            })
          }
        />
      </Animated.View>
    ),
    [isTopicCompleted, subjectColor, navigation, chapterId, subject],
  );

  const keyExtractor = useCallback((item: Topic) => item.id, []);

  if (!chapter) {
    return (
      <ScreenContainer>
        <Text style={styles.errorText}>Chapter not found</Text>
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

      <Badge
        label={subjectLabel}
        color={subjectColor}
        backgroundColor={subjectBg}
        style={styles.badge}
      />

      <Text style={styles.title}>{chapter.title}</Text>
      <Text style={styles.description}>{chapter.description}</Text>

      <FlatList
        data={chapter.topics}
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
  badge: {
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.h1,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  listContent: {
    paddingBottom: spacing['2xl'],
  },
  separator: {
    height: spacing.sm,
  },
  errorText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
