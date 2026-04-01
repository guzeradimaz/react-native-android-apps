import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors, spacing, borderRadius, typography } from '../../app/theme';
import { useUserStore } from '../../stores/useUserStore';
import { Achievement } from '../../stores/types';
import Header from '../../components/common/Header';
import Card from '../../components/common/Card';

export default function AchievementsScreen() {
  const navigation = useNavigation();
  const getInitializedAchievements = useUserStore(s => s.getInitializedAchievements);
  const achievements = getInitializedAchievements();

  const unlocked = achievements.filter(a => a.unlockedAt);
  const locked = achievements.filter(a => !a.unlockedAt);

  const renderAchievement = ({ item }: { item: Achievement }) => {
    const isUnlocked = !!item.unlockedAt;

    return (
      <Card style={[styles.card, !isUnlocked && styles.cardLocked]}>
        <View style={styles.row}>
          <View style={[styles.iconCircle, isUnlocked && styles.iconCircleUnlocked]}>
            <Text style={styles.icon}>{isUnlocked ? '🏆' : '🔒'}</Text>
          </View>
          <View style={styles.info}>
            <Text style={[styles.title, !isUnlocked && styles.titleLocked]}>{item.title}</Text>
            <Text style={styles.desc}>{item.description}</Text>
            <View style={styles.rewardRow}>
              <Text style={styles.reward}>🪙 {item.coinReward}</Text>
              {item.xpReward > 0 && <Text style={styles.reward}>✨ {item.xpReward} XP</Text>}
            </View>
          </View>
          {isUnlocked && (
            <Text style={styles.checkmark}>✓</Text>
          )}
        </View>
      </Card>
    );
  };

  return (
    <View style={styles.container}>
      <Header
        title="Achievements"
        leftAction={{ icon: '←', onPress: () => navigation.goBack() }}
      />

      <Text style={styles.progressText}>
        {unlocked.length} / {achievements.length} Unlocked
      </Text>

      <FlatList
        data={[...unlocked, ...locked]}
        keyExtractor={item => item.id}
        renderItem={renderAchievement}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundDark,
  },
  progressText: {
    ...typography.captionBold,
    color: Colors.primaryLight,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  list: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 120,
  },
  card: {
    marginBottom: spacing.sm,
    padding: spacing.md,
  },
  cardLocked: {
    opacity: 0.5,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircleUnlocked: {
    backgroundColor: Colors.coinGold + '20',
  },
  icon: {
    fontSize: 20,
  },
  info: {
    flex: 1,
  },
  title: {
    ...typography.bodyBold,
    color: Colors.textPrimaryDark,
  },
  titleLocked: {
    color: Colors.textSecondary,
  },
  desc: {
    ...typography.small,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  rewardRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.xs,
  },
  reward: {
    ...typography.small,
    color: Colors.textMuted,
  },
  checkmark: {
    fontSize: 20,
    color: Colors.success,
    fontWeight: '700',
  },
});
