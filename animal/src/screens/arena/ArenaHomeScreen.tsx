import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import {ScreenContainer} from '@/components/layout/ScreenContainer';
import {GlassCard} from '@/components/ui/GlassCard';
import {AnimatedPressable} from '@/components/ui/AnimatedPressable';
import {ArenaIcon} from '@/components/svg/TabIcons';
import {animals, animalsMap} from '@/data/animals';
import {useBattleHistory} from '@/hooks/useBattleHistory';
import {colors, radius, spacing, typography, elevation} from '@/theme';

function getRandomPair() {
  const shuffled = [...animals].sort(() => Math.random() - 0.5);
  return [shuffled[0].id, shuffled[1].id];
}

const TAB_BAR_HEIGHT = 100;

export function ArenaHomeScreen() {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const {history} = useBattleHistory();

  const topBySpeed = [...animals]
    .sort((a, b) => b.stats.speedKmh - a.stats.speedKmh)
    .slice(0, 3);
  const topByDanger = [...animals]
    .sort((a, b) => b.stats.dangerLevel - a.stats.dangerLevel)
    .slice(0, 3);

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          {paddingBottom: TAB_BAR_HEIGHT + insets.bottom + 20},
        ]}>
        <Text style={styles.title}>Arena</Text>
        <Text style={styles.subtitle}>
          Compare real-world animal stats to find out who's the strongest
        </Text>

        {/* Start Battle */}
        <AnimatedPressable
          onPress={() => navigation.navigate('ArenaBattle')}
          scaleDown={0.95}>
          <LinearGradient
            colors={[colors.vsFireStart, colors.vsFireEnd]}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 1}}
            style={styles.startBtn}>
            <ArenaIcon size={40} color={colors.white} />
            <Text style={styles.startText}>START BATTLE</Text>
            <Text style={styles.startSubtext}>
              Pick two animals and compare their stats
            </Text>
          </LinearGradient>
        </AnimatedPressable>

        {/* Random Battle */}
        <AnimatedPressable
          onPress={() => {
            const [idA, idB] = getRandomPair();
            navigation.navigate('ArenaBattle', {
              randomAnimalAId: idA,
              randomAnimalBId: idB,
            });
          }}
          scaleDown={0.95}>
          <GlassCard elevated style={styles.randomCard}>
            <View style={styles.randomInner}>
              <Text style={styles.randomIcon}>🎲</Text>
              <View style={{flex: 1}}>
                <Text style={styles.randomTitle}>Random Battle</Text>
                <Text style={styles.randomSub}>
                  Two random animals, instant fight
                </Text>
              </View>
              <Text style={styles.randomArrow}>→</Text>
            </View>
          </GlassCard>
        </AnimatedPressable>

        {/* How to play */}
        <GlassCard style={styles.howCard}>
          <View style={styles.howInner}>
            <Text style={styles.sectionTitle}>How it works</Text>

            <View style={styles.step}>
              <View style={styles.stepBadge}>
                <Text style={styles.stepNum}>1</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Pick two animals</Text>
                <Text style={styles.stepDesc}>
                  Choose any two animals from the catalog to face off
                </Text>
              </View>
            </View>

            <View style={styles.step}>
              <View style={styles.stepBadge}>
                <Text style={styles.stepNum}>2</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Compare 5 stats</Text>
                <Text style={styles.stepDesc}>
                  Speed, weight, height, lifespan, and danger level are compared
                  one by one
                </Text>
              </View>
            </View>

            <View style={styles.step}>
              <View style={styles.stepBadge}>
                <Text style={styles.stepNum}>3</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Winner takes the round</Text>
                <Text style={styles.stepDesc}>
                  The animal that wins more stat comparisons wins the battle
                </Text>
              </View>
            </View>
          </View>
        </GlassCard>

        {/* Leaderboard Preview */}
        <AnimatedPressable
          onPress={() => navigation.navigate('ArenaLeaderboard')}
          scaleDown={0.98}>
          <GlassCard elevated style={styles.leaderCard}>
            <View style={styles.leaderInner}>
              <Text style={styles.sectionTitle}>Leaderboard</Text>

              <Text style={styles.categoryLabel}>Fastest</Text>
              {topBySpeed.map((a, i) => (
                <View key={a.id} style={styles.leaderRow}>
                  <Text style={styles.leaderRank}>{i + 1}</Text>
                  <Text style={styles.leaderEmoji}>{a.emoji}</Text>
                  <Text style={styles.leaderName}>{a.name}</Text>
                  <Text style={styles.leaderStat}>{a.stats.speedKmh} km/h</Text>
                </View>
              ))}

              <Text style={[styles.categoryLabel, {marginTop: spacing.md}]}>
                Most Dangerous
              </Text>
              {topByDanger.map((a, i) => (
                <View key={a.id} style={styles.leaderRow}>
                  <Text style={styles.leaderRank}>{i + 1}</Text>
                  <Text style={styles.leaderEmoji}>{a.emoji}</Text>
                  <Text style={styles.leaderName}>{a.name}</Text>
                  <Text style={styles.leaderStat}>
                    {a.stats.dangerLevel}/10
                  </Text>
                </View>
              ))}

              <Text style={styles.seeAll}>See full leaderboard →</Text>
            </View>
          </GlassCard>
        </AnimatedPressable>

        {/* Recent Battles */}
        {history.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Recent Battles</Text>
            {history.slice(0, 5).map(battle => {
              const a = animalsMap.get(battle.animalAId);
              const b = animalsMap.get(battle.animalBId);
              if (!a || !b) return null;
              return (
                <GlassCard key={battle.id} style={styles.historyCard}>
                  <View style={styles.historyInner}>
                    <View style={styles.historyAnimal}>
                      <Text style={styles.historyEmoji}>{a.emoji}</Text>
                      <Text style={styles.historyName} numberOfLines={1}>
                        {a.name}
                      </Text>
                    </View>
                    <View style={styles.historyScore}>
                      <Text style={styles.historyScoreText}>
                        {battle.scoreA} : {battle.scoreB}
                      </Text>
                    </View>
                    <View
                      style={[styles.historyAnimal, {alignItems: 'flex-end'}]}>
                      <Text style={styles.historyEmoji}>{b.emoji}</Text>
                      <Text style={styles.historyName} numberOfLines={1}>
                        {b.name}
                      </Text>
                    </View>
                  </View>
                </GlassCard>
              );
            })}
          </>
        )}
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    gap: spacing.md,
  },
  title: {
    ...typography.h1,
    marginTop: spacing.md,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.textMuted,
  },
  startBtn: {
    borderRadius: radius['2xl'],
    padding: spacing.xl,
    alignItems: 'center',
    gap: spacing.sm,
    ...elevation.xl,
  },
  startText: {
    ...typography.h1,
    color: colors.white,
    letterSpacing: 2,
  },
  startSubtext: {
    ...typography.bodySmall,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
  randomCard: {
    overflow: 'hidden',
  },
  randomInner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.md,
  },
  randomIcon: {
    fontSize: 32,
  },
  randomTitle: {
    ...typography.h3,
  },
  randomSub: {
    ...typography.micro,
    color: colors.textMuted,
  },
  randomArrow: {
    ...typography.h2,
    color: colors.textMuted,
  },
  howCard: {
    overflow: 'hidden',
  },
  howInner: {
    padding: spacing.md,
    gap: spacing.md,
  },
  step: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'flex-start',
  },
  stepBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary + '25',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNum: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '700',
  },
  stepContent: {
    flex: 1,
    gap: 2,
  },
  stepTitle: {
    ...typography.body,
    fontWeight: '600',
  },
  stepDesc: {
    ...typography.micro,
    color: colors.textMuted,
    lineHeight: 16,
  },
  leaderCard: {
    overflow: 'hidden',
  },
  leaderInner: {
    padding: spacing.md,
  },
  sectionTitle: {
    ...typography.h2,
    marginBottom: spacing.sm,
  },
  categoryLabel: {
    ...typography.caption,
    color: colors.textAccent,
    marginBottom: spacing.sm,
  },
  leaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs,
    gap: spacing.sm,
  },
  leaderRank: {
    ...typography.h3,
    color: colors.winnerGoldStart,
    width: 20,
    textAlign: 'center',
  },
  leaderEmoji: {
    fontSize: 24,
  },
  leaderName: {
    ...typography.body,
    flex: 1,
  },
  leaderStat: {
    ...typography.caption,
    color: colors.textAccent,
    fontWeight: '700',
  },
  seeAll: {
    ...typography.caption,
    color: colors.primary,
    textAlign: 'center',
    marginTop: spacing.md,
  },
  historyCard: {
    overflow: 'hidden',
  },
  historyInner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
  },
  historyAnimal: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
  },
  historyEmoji: {
    fontSize: 28,
  },
  historyName: {
    ...typography.micro,
    color: colors.textPrimary,
  },
  historyScore: {
    paddingHorizontal: spacing.md,
  },
  historyScoreText: {
    ...typography.h2,
    color: colors.textAccent,
  },
});
