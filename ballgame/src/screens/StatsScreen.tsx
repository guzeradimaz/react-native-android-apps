import React, {useState, useEffect, useCallback} from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useFocusEffect} from '@react-navigation/native';
import {Colors, Spacing, FontSize} from '../constants/theme';
import {AppSettings, GameStats} from '../types';
import {StorageService} from '../services/StorageService';

interface StatsScreenProps {
  settings: AppSettings;
}

export function StatsScreen({settings}: StatsScreenProps) {
  const insets = useSafeAreaInsets();
  const colors = settings.darkMode ? Colors.dark : Colors.light;
  const [stats, setStats] = useState<GameStats>({
    ballsLaunched: 0,
    targetsHit: 0,
    bestScore: 0,
    totalScore: 0,
    challengeStars: {},
  });

  useFocusEffect(
    useCallback(() => {
      StorageService.getStats().then(setStats);
    }, []),
  );

  const totalStars = Object.values(stats.challengeStars).reduce((a, b) => a + b, 0);

  const statItems = [
    {label: 'Balls Launched', value: stats.ballsLaunched, icon: '●'},
    {label: 'Targets Hit', value: stats.targetsHit, icon: '◎'},
    {label: 'Best Score', value: stats.bestScore, icon: '★'},
    {label: 'Total Score', value: stats.totalScore, icon: '∑'},
    {label: 'Stars Earned', value: totalStars, icon: '✦'},
  ];

  return (
    <View style={[styles.container, {backgroundColor: colors.background, paddingTop: insets.top}]}>
      <View style={[styles.header, {backgroundColor: colors.surface, borderBottomColor: colors.border}]}>
        <Text style={[styles.title, {color: colors.text}]}>Statistics</Text>
        <Text style={[styles.subtitle, {color: colors.textSecondary}]}>
          Your game performance
        </Text>
      </View>

      <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
        {statItems.map((item, index) => (
          <View
            key={index}
            style={[styles.statCard, {backgroundColor: colors.surface, borderColor: colors.border}]}>
            <View style={[styles.iconContainer, {backgroundColor: colors.accent + '20'}]}>
              <Text style={[styles.icon, {color: colors.accent}]}>{item.icon}</Text>
            </View>
            <View style={styles.statInfo}>
              <Text style={[styles.statLabel, {color: colors.textSecondary}]}>{item.label}</Text>
              <Text style={[styles.statValue, {color: colors.text}]}>{item.value}</Text>
            </View>
          </View>
        ))}

        <View style={[styles.summaryCard, {backgroundColor: colors.accent + '15', borderColor: colors.accent + '30'}]}>
          <Text style={[styles.summaryTitle, {color: colors.accent}]}>Accuracy</Text>
          <Text style={[styles.summaryValue, {color: colors.text}]}>
            {stats.ballsLaunched > 0
              ? `${((stats.targetsHit / stats.ballsLaunched) * 100).toFixed(1)}%`
              : '0%'}
          </Text>
          <Text style={[styles.summarySubtitle, {color: colors.textSecondary}]}>
            {stats.targetsHit} hits / {stats.ballsLaunched} balls
          </Text>
        </View>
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
  list: {flex: 1},
  listContent: {padding: Spacing.md, gap: Spacing.md},
  statCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    padding: Spacing.md,
    borderWidth: 1,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  icon: {fontSize: 20},
  statInfo: {flex: 1},
  statLabel: {fontSize: FontSize.sm},
  statValue: {fontSize: FontSize.xl, fontWeight: '700'},
  summaryCard: {
    borderRadius: 12,
    padding: Spacing.lg,
    borderWidth: 1,
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  summaryTitle: {fontSize: FontSize.md, fontWeight: '600'},
  summaryValue: {fontSize: FontSize.xxl, fontWeight: '700', marginVertical: Spacing.sm},
  summarySubtitle: {fontSize: FontSize.sm},
});
