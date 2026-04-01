import React, {useState, useMemo} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {ScreenContainer} from '@/components/layout/ScreenContainer';
import {GlassCard} from '@/components/ui/GlassCard';
import {AnimatedPressable} from '@/components/ui/AnimatedPressable';
import {animals} from '@/data/animals';
import {arenaStats, ArenaStat} from '@/data/arenaStats';
import {colors, radius, spacing, typography} from '@/theme';

export function ArenaLeaderboardScreen() {
  const navigation = useNavigation<any>();
  const [selectedStat, setSelectedStat] = useState<ArenaStat>(arenaStats[0]);

  const sorted = useMemo(() => {
    return [...animals].sort(
      (a, b) => b.stats[selectedStat.key] - a.stats[selectedStat.key],
    );
  }, [selectedStat]);

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <AnimatedPressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>‹</Text>
        </AnimatedPressable>
        <Text style={styles.title}>Leaderboard</Text>
      </View>

      <View style={styles.tabs}>
        {arenaStats.map(stat => (
          <AnimatedPressable
            key={stat.key}
            onPress={() => setSelectedStat(stat)}
            style={[
              styles.tab,
              selectedStat.key === stat.key && styles.tabActive,
            ]}>
            <Text style={styles.tabEmoji}>{stat.icon}</Text>
            <Text
              style={[
                styles.tabLabel,
                selectedStat.key === stat.key && styles.tabLabelActive,
              ]}
              numberOfLines={1}>
              {stat.label}
            </Text>
          </AnimatedPressable>
        ))}
      </View>

      <FlatList
        data={sorted}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({item, index}) => {
          const isTop3 = index < 3;
          const medalEmojis = ['🥇', '🥈', '🥉'];
          return (
            <GlassCard style={styles.rowCard}>
              <View style={styles.row}>
                <Text style={[styles.rank, isTop3 && styles.rankTop]}>
                  {isTop3 ? medalEmojis[index] : `${index + 1}`}
                </Text>
                <Text style={styles.emoji}>{item.emoji}</Text>
                <View style={styles.rowInfo}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.nameRu}>{item.nameRu}</Text>
                </View>
                <Text style={[styles.statValue, isTop3 && styles.statValueTop]}>
                  {item.stats[selectedStat.key]}
                  {selectedStat.unit}
                </Text>
              </View>
            </GlassCard>
          );
        }}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.glass,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backText: {
    fontSize: 24,
    color: colors.textPrimary,
  },
  title: {
    ...typography.h1,
  },
  tabs: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.glass,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    gap: 2,
  },
  tabActive: {
    backgroundColor: colors.primary + '25',
    borderColor: colors.primary + '50',
  },
  tabEmoji: {
    fontSize: 16,
  },
  tabLabel: {
    ...typography.micro,
    color: colors.textMuted,
    textAlign: 'center',
    fontSize: 9,
  },
  tabLabelActive: {
    color: colors.primary,
  },
  list: {
    gap: spacing.sm,
    paddingBottom: 120,
  },
  rowCard: {
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.sm,
  },
  rank: {
    ...typography.h3,
    width: 30,
    textAlign: 'center',
    color: colors.textMuted,
  },
  rankTop: {
    fontSize: 22,
  },
  emoji: {
    fontSize: 28,
  },
  rowInfo: {
    flex: 1,
  },
  name: {
    ...typography.body,
    fontWeight: '600',
  },
  nameRu: {
    ...typography.micro,
    color: colors.textMuted,
  },
  statValue: {
    ...typography.h3,
    color: colors.textAccent,
  },
  statValueTop: {
    color: colors.winnerGoldStart,
    fontWeight: '700',
  },
});
