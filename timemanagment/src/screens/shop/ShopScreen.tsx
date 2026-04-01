import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, spacing, borderRadius, typography } from '../../app/theme';
import { useUserStore } from '../../stores/useUserStore';
import { TREE_TYPES } from '../../data/treeTypes';
import { xpProgressInLevel } from '../../utils/levels';
import TreeRenderer from '../../components/trees/TreeRenderer';
import Header from '../../components/common/Header';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import type { ShopStackParamList } from '../../navigation/types';

const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_WIDTH = (SCREEN_WIDTH - spacing.lg * 2 - spacing.sm) / 2;

export default function ShopScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<ShopStackParamList>>();
  const stats = useUserStore(s => s.stats);
  const unlockTree = useUserStore(s => s.unlockTree);
  const selectTree = useUserStore(s => s.selectTree);
  const xpProgress = xpProgressInLevel(stats.xp);

  return (
    <View style={styles.container}>
      <Header
        title="Shop"
        showCoins
        rightAction={{ icon: '⚙️', onPress: () => navigation.navigate('Settings') }}
      />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Level card */}
        <Card style={styles.levelCard}>
          <View style={styles.levelRow}>
            <View>
              <Text style={styles.levelNumber}>Level {stats.level}</Text>
              <Text style={styles.xpText}>{Math.round(xpProgress.current)} / {xpProgress.needed} XP</Text>
            </View>
            <TouchableOpacity
              onPress={() => navigation.navigate('Achievements')}
              style={styles.achievBtn}
            >
              <Text style={styles.achievBtnText}>🏆 Achievements</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.xpTrack}>
            <View style={[styles.xpFill, { width: `${xpProgress.percentage}%` }]} />
          </View>
        </Card>

        {/* Tree shop */}
        <Text style={styles.sectionTitle}>Tree Collection</Text>
        <Text style={styles.sectionSubtitle}>
          Unlock new trees to diversify your forest
        </Text>

        <View style={styles.treeGrid}>
          {TREE_TYPES.map(tree => {
            const isUnlocked = stats.unlockedTrees.includes(tree.type);
            const isSelected = stats.selectedTreeType === tree.type;
            const canAfford = stats.coins >= tree.cost;
            const levelMet = stats.level >= tree.unlockLevel;

            return (
              <Card
                key={tree.type}
                style={[styles.treeCard, isSelected && styles.treeCardSelected]}
              >
                <View style={styles.treePreview}>
                  <TreeRenderer
                    type={tree.type}
                    progress={1}
                    size={80}
                  />
                </View>

                <Text style={styles.treeName}>{tree.name}</Text>
                <Text style={styles.treeDesc} numberOfLines={1}>{tree.description}</Text>

                {isUnlocked ? (
                  <Button
                    title={isSelected ? 'Selected' : 'Select'}
                    onPress={() => selectTree(tree.type)}
                    variant={isSelected ? 'primary' : 'secondary'}
                    size="sm"
                    disabled={isSelected}
                    style={styles.treeBtn}
                  />
                ) : (
                  <View style={styles.lockInfo}>
                    {!levelMet && (
                      <Text style={styles.lockText}>Lv.{tree.unlockLevel}</Text>
                    )}
                    <Button
                      title={`🪙 ${tree.cost}`}
                      onPress={() => unlockTree(tree.type, tree.cost)}
                      variant="secondary"
                      size="sm"
                      disabled={!canAfford || !levelMet}
                      style={styles.treeBtn}
                    />
                  </View>
                )}
              </Card>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundDark,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: 120,
  },
  levelCard: {
    marginBottom: spacing.xl,
    padding: spacing.lg,
  },
  levelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  levelNumber: {
    ...typography.h2,
    color: Colors.xpPurple,
  },
  xpText: {
    ...typography.caption,
    color: Colors.textSecondary,
  },
  achievBtn: {
    backgroundColor: Colors.coinGold + '15',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
  },
  achievBtnText: {
    color: Colors.coinGold,
    fontSize: 13,
    fontWeight: '600',
  },
  xpTrack: {
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  xpFill: {
    height: '100%',
    backgroundColor: Colors.xpPurple,
    borderRadius: 4,
  },
  sectionTitle: {
    ...typography.h3,
    color: Colors.textPrimaryDark,
    marginBottom: spacing.xs,
  },
  sectionSubtitle: {
    ...typography.caption,
    color: Colors.textSecondary,
    marginBottom: spacing.lg,
  },
  treeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  treeCard: {
    width: CARD_WIDTH,
    alignItems: 'center',
    padding: spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  treeCardSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '10',
  },
  treePreview: {
    height: 90,
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  treeName: {
    ...typography.bodyBold,
    color: Colors.textPrimaryDark,
    marginBottom: 2,
  },
  treeDesc: {
    ...typography.small,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  treeBtn: {
    alignSelf: 'stretch',
  },
  lockInfo: {
    alignItems: 'center',
    alignSelf: 'stretch',
    gap: spacing.xs,
  },
  lockText: {
    ...typography.small,
    color: Colors.textMuted,
  },
});
