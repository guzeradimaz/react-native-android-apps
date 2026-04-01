import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, spacing, borderRadius, typography } from '../../app/theme';
import { useForestStore } from '../../stores/useForestStore';
import { useUserStore } from '../../stores/useUserStore';
import { Tree } from '../../stores/types';
import { formatMinutesToDisplay } from '../../utils/formatTime';
import Header from '../../components/common/Header';
import Card from '../../components/common/Card';
import BlurCard from '../../components/common/BlurCard';
import EmptyState from '../../components/common/EmptyState';
import TreeRenderer from '../../components/trees/TreeRenderer';
import type { RootStackParamList } from '../../navigation/types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const COLUMNS = SCREEN_WIDTH > 400 ? 4 : 3;
const TREE_SIZE = (SCREEN_WIDTH - spacing.lg * 2 - spacing.sm * (COLUMNS - 1)) / COLUMNS;

type Filter = 'all' | 'today' | 'week';

export default function ForestScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const trees = useForestStore(s => s.trees);
  const stats = useUserStore(s => s.stats);
  const dailyLogs = useUserStore(s => s.dailyLogs);
  const [filter, setFilter] = useState<Filter>('all');

  const todayDate = new Date();
  todayDate.setHours(0, 0, 0, 0);
  const todayStart = todayDate.getTime();

  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - 7);
  weekStart.setHours(0, 0, 0, 0);

  const filteredTrees = trees.filter(t => {
    if (filter === 'today') return t.plantedAt >= todayStart;
    if (filter === 'week') return t.plantedAt >= weekStart.getTime();
    return true;
  }).reverse();

  const todayLog = dailyLogs.find(l => l.date === new Date().toISOString().split('T')[0]);
  const todayMinutes = todayLog?.focusMinutes ?? 0;
  const goalProgress = Math.min(1, todayMinutes / stats.dailyGoalMinutes);

  const aliveCount = trees.filter(t => t.growthStage !== 'dead' && t.growthStage !== 'withered').length;

  const renderTree = ({ item }: { item: Tree }) => (
    <View style={styles.treeCell}>
      <TreeRenderer
        type={item.type}
        progress={item.growthStage === 'mature' ? 1 : item.health / 100}
        size={TREE_SIZE - 8}
        growthStage={item.growthStage}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <Header title="My Forest" showCoins showStreak />

      {/* Daily goal bar */}
      <BlurCard style={styles.goalCard}>
        <View style={styles.goalHeader}>
          <Text style={styles.goalTitle}>Today's Goal</Text>
          <Text style={styles.goalTime}>
            {formatMinutesToDisplay(todayMinutes)} / {formatMinutesToDisplay(stats.dailyGoalMinutes)}
          </Text>
        </View>
        <View style={styles.goalTrack}>
          <View style={[styles.goalFill, { width: `${goalProgress * 100}%` }]} />
        </View>
        {goalProgress >= 1 && <Text style={styles.goalComplete}>Goal reached! 🎯</Text>}
      </BlurCard>

      {/* Stats row */}
      <View style={styles.statsRow}>
        <View style={styles.miniStat}>
          <Text style={styles.miniStatValue}>{trees.length}</Text>
          <Text style={styles.miniStatLabel}>Total</Text>
        </View>
        <View style={styles.miniStat}>
          <Text style={[styles.miniStatValue, { color: Colors.success }]}>{aliveCount}</Text>
          <Text style={styles.miniStatLabel}>Alive</Text>
        </View>
        <View style={styles.miniStat}>
          <Text style={[styles.miniStatValue, { color: Colors.danger }]}>{trees.length - aliveCount}</Text>
          <Text style={styles.miniStatLabel}>Dead</Text>
        </View>
        <View style={styles.miniStat}>
          <Text style={[styles.miniStatValue, { color: Colors.accent }]}>{formatMinutesToDisplay(stats.totalFocusMinutes)}</Text>
          <Text style={styles.miniStatLabel}>Focus</Text>
        </View>
      </View>

      {/* Filter */}
      <View style={styles.filterRow}>
        {(['all', 'today', 'week'] as Filter[]).map(f => (
          <TouchableOpacity
            key={f}
            onPress={() => setFilter(f)}
            style={[styles.filterChip, filter === f && styles.filterChipActive]}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
              {f === 'all' ? 'All Trees' : f === 'today' ? 'Today' : 'This Week'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Tree grid */}
      {filteredTrees.length === 0 ? (
        <EmptyState
          icon="🌱"
          title="Your forest is empty"
          subtitle="Complete focus sessions to grow trees and build your forest!"
          actionLabel="Start Focus"
          onAction={() => navigation.navigate('MainTabs', { screen: 'Focus' })}
        />
      ) : (
        <FlatList
          data={filteredTrees}
          keyExtractor={item => item.id}
          renderItem={renderTree}
          numColumns={COLUMNS}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.gridRow}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundDark,
  },
  goalCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    padding: spacing.md,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  goalTitle: {
    ...typography.captionBold,
    color: Colors.textSecondary,
  },
  goalTime: {
    ...typography.captionBold,
    color: Colors.primaryLight,
  },
  goalTrack: {
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  goalFill: {
    height: '100%',
    backgroundColor: Colors.primaryLight,
    borderRadius: 3,
  },
  goalComplete: {
    ...typography.small,
    color: Colors.success,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  miniStat: {
    flex: 1,
    backgroundColor: Colors.cardDark,
    borderRadius: borderRadius.md,
    padding: spacing.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  miniStatValue: {
    color: Colors.textPrimaryDark,
    fontSize: 16,
    fontWeight: '700',
  },
  miniStatLabel: {
    ...typography.small,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  filterChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterChipActive: {
    backgroundColor: Colors.primary + '30',
    borderColor: Colors.primary,
  },
  filterText: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '500',
  },
  filterTextActive: {
    color: Colors.primaryLight,
  },
  grid: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 100,
  },
  gridRow: {
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  treeCell: {
    width: TREE_SIZE,
    height: TREE_SIZE,
    backgroundColor: Colors.cardDark,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
});
