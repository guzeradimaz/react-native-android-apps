import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, spacing, borderRadius, typography } from '../../app/theme';
import { TreeType } from '../../stores/types';
import TreeRenderer from '../../components/trees/TreeRenderer';
import Button from '../../components/common/Button';
import type { RootStackParamList } from '../../navigation/types';

export default function SessionCompleteModal() {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'SessionCompleteModal'>>();
  const insets = useSafeAreaInsets();
  const { xpEarned, coinsEarned, completionPercentage, treeType, newAchievements } = route.params;

  const isFullComplete = completionPercentage >= 100;

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + spacing.lg }]}>
      <View style={styles.handle} />

      <Text style={styles.emoji}>{isFullComplete ? '🎉' : '✨'}</Text>
      <Text style={styles.title}>
        {isFullComplete ? 'Session Complete!' : 'Good Effort!'}
      </Text>
      <Text style={styles.subtitle}>
        {isFullComplete
          ? 'Your tree has fully grown!'
          : `You completed ${Math.round(completionPercentage)}% of your session`}
      </Text>

      <View style={styles.treeWrapper}>
        <TreeRenderer
          type={treeType as TreeType}
          progress={completionPercentage / 100}
          size={150}
        />
      </View>

      <View style={styles.rewardsWrapper}>
        <BlurView
          style={StyleSheet.absoluteFill}
          blurType="light"
          blurAmount={20}
          reducedTransparencyFallbackColor={Colors.cardDark}
        />
        <View style={styles.rewardsOverlay} />
        <View style={styles.rewards}>
          <View style={styles.rewardItem}>
            <Text style={styles.rewardIcon}>✨</Text>
            <Text style={styles.rewardValue}>+{xpEarned}</Text>
            <Text style={styles.rewardLabel}>XP</Text>
          </View>
          <View style={styles.rewardDivider} />
          <View style={styles.rewardItem}>
            <Text style={styles.rewardIcon}>🪙</Text>
            <Text style={styles.rewardValue}>+{coinsEarned}</Text>
            <Text style={styles.rewardLabel}>Coins</Text>
          </View>
        </View>
      </View>

      {newAchievements.length > 0 && (
        <View style={styles.achievementsSection}>
          <Text style={styles.achievementsTitle}>New Achievements!</Text>
          {newAchievements.map((name, i) => (
            <View key={i} style={styles.achievementRow}>
              <Text style={styles.achievementIcon}>🏆</Text>
              <Text style={styles.achievementName}>{name}</Text>
            </View>
          ))}
        </View>
      )}

      <Button
        title="Continue"
        onPress={() => navigation.goBack()}
        size="lg"
        style={styles.continueBtn}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundDark,
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    marginBottom: spacing.xxl,
  },
  emoji: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  title: {
    ...typography.h1,
    color: Colors.textPrimaryDark,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  treeWrapper: {
    marginVertical: spacing.xxl,
  },
  rewardsWrapper: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
    alignSelf: 'stretch',
  },
  rewardsOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  rewards: {
    flexDirection: 'row',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.xxxl,
    alignItems: 'center',
  },
  rewardItem: {
    alignItems: 'center',
    flex: 1,
  },
  rewardIcon: {
    fontSize: 24,
    marginBottom: spacing.xs,
  },
  rewardValue: {
    ...typography.h2,
    color: Colors.textPrimaryDark,
  },
  rewardLabel: {
    ...typography.small,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  rewardDivider: {
    width: 1,
    height: 50,
    backgroundColor: Colors.border,
    marginHorizontal: spacing.xl,
  },
  achievementsSection: {
    marginTop: spacing.xl,
    alignSelf: 'stretch',
    backgroundColor: Colors.coinGold + '10',
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: Colors.coinGold + '30',
  },
  achievementsTitle: {
    ...typography.captionBold,
    color: Colors.coinGold,
    marginBottom: spacing.md,
  },
  achievementRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  achievementIcon: {
    fontSize: 16,
  },
  achievementName: {
    ...typography.body,
    color: Colors.textPrimaryDark,
  },
  continueBtn: {
    alignSelf: 'stretch',
    marginTop: spacing.xxl,
  },
});
