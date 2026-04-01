import React, {useState, useCallback} from 'react';
import {View, Text, StyleSheet, ScrollView, TouchableOpacity} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {Colors, Spacing, FontSize} from '../constants/theme';
import {CHALLENGES, LEVELS} from '../constants/levels';
import {AppSettings} from '../types';
import {StorageService} from '../services/StorageService';

interface ChallengesScreenProps {
  settings: AppSettings;
}

export function ChallengesScreen({settings}: ChallengesScreenProps) {
  const insets = useSafeAreaInsets();
  const colors = settings.darkMode ? Colors.dark : Colors.light;
  const navigation = useNavigation<any>();
  const [stars, setStars] = useState<Record<number, number>>({});

  useFocusEffect(
    useCallback(() => {
      StorageService.getStats().then(stats => {
        setStars(stats.challengeStars || {});
      });
    }, []),
  );

  const totalEarned = Object.values(stars).reduce((a, b) => a + b, 0);
  const totalPossible = CHALLENGES.length * 3;

  const renderStars = (count: number) => {
    return (
      <View style={styles.starsRow}>
        {[1, 2, 3].map(i => (
          <Text
            key={i}
            style={[
              styles.starIcon,
              {color: i <= count ? colors.gold : colors.border},
            ]}>
            {i <= count ? '\u2605' : '\u2606'}
          </Text>
        ))}
      </View>
    );
  };

  const handleChallengePress = useCallback((levelId: number) => {
    navigation.navigate('Play');
  }, [navigation]);

  return (
    <View style={[styles.container, {backgroundColor: colors.background, paddingTop: insets.top}]}>
      <View style={[styles.header, {backgroundColor: colors.surface, borderBottomColor: colors.border}]}>
        <Text style={[styles.title, {color: colors.text}]}>Challenges</Text>
        <Text style={[styles.subtitle, {color: colors.textSecondary}]}>
          Complete challenges to earn stars
        </Text>
        <View style={[styles.totalBar, {backgroundColor: colors.border}]}>
          <View
            style={[
              styles.totalFill,
              {
                width: `${totalPossible > 0 ? (totalEarned / totalPossible) * 100 : 0}%`,
                backgroundColor: colors.gold,
              },
            ]}
          />
        </View>
        <Text style={[styles.totalText, {color: colors.gold}]}>
          {totalEarned}/{totalPossible} stars
        </Text>
      </View>

      <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
        {CHALLENGES.map(challenge => {
          const level = LEVELS.find(l => l.id === challenge.levelId);
          const earned = stars[challenge.id] || 0;
          const isCompleted = earned > 0;

          return (
            <TouchableOpacity
              key={challenge.id}
              style={[
                styles.card,
                {
                  backgroundColor: colors.surface,
                  borderColor: isCompleted ? colors.gold + '50' : colors.border,
                },
              ]}
              onPress={() => handleChallengePress(challenge.levelId)}
              activeOpacity={0.7}>
              <View style={styles.cardHeader}>
                <View style={styles.cardTitleRow}>
                  {isCompleted && (
                    <View style={[styles.completeBadge, {backgroundColor: '#4caf50'}]}>
                      <Text style={styles.completeBadgeText}>{'\u2713'}</Text>
                    </View>
                  )}
                  <Text style={[styles.cardTitle, {color: colors.text}]}>
                    {challenge.name}
                  </Text>
                </View>
                {renderStars(earned)}
              </View>
              <Text style={[styles.cardDescription, {color: colors.textSecondary}]}>
                {challenge.description}
              </Text>
              <View style={styles.cardFooter}>
                <View style={[styles.levelTag, {backgroundColor: colors.accent + '15'}]}>
                  <Text style={[styles.levelTagText, {color: colors.accent}]}>
                    Level {level?.id}: {level?.name || 'Unknown'}
                  </Text>
                </View>
                <Text style={[styles.playHint, {color: colors.accent}]}>
                  Play {'\u203A'}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1},
  header: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
  },
  title: {fontSize: FontSize.xl, fontWeight: '700'},
  subtitle: {fontSize: FontSize.sm, marginTop: 4},
  totalBar: {
    height: 6,
    borderRadius: 3,
    marginTop: Spacing.sm,
    overflow: 'hidden',
  },
  totalFill: {
    height: '100%',
    borderRadius: 3,
  },
  totalText: {
    fontSize: FontSize.sm,
    fontWeight: '700',
    marginTop: 4,
    textAlign: 'right',
  },
  list: {flex: 1},
  listContent: {padding: Spacing.md, gap: Spacing.md},
  card: {
    borderRadius: 12,
    padding: Spacing.md,
    borderWidth: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  completeBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  completeBadgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  cardTitle: {fontSize: FontSize.lg, fontWeight: '700'},
  cardDescription: {fontSize: FontSize.md, marginTop: Spacing.sm},
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  levelTag: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: 6,
  },
  levelTagText: {
    fontSize: FontSize.sm,
    fontWeight: '600',
  },
  playHint: {
    fontSize: FontSize.sm,
    fontWeight: '700',
  },
  starsRow: {
    flexDirection: 'row',
    gap: 2,
  },
  starIcon: {
    fontSize: 18,
  },
});
