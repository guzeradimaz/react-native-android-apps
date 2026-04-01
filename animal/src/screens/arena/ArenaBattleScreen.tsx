import React, {useState, useEffect, useCallback} from 'react';
import {FlatList, StyleSheet, Text, View, Dimensions} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  FadeIn,
  FadeInDown,
  FadeInUp,
  SlideInLeft,
  SlideInRight,
  ZoomIn,
} from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {ScreenContainer} from '@/components/layout/ScreenContainer';
import {GlassCard} from '@/components/ui/GlassCard';
import {AnimatedPressable} from '@/components/ui/AnimatedPressable';
import {SearchInput} from '@/components/ui/SearchInput';
import {VSEmblem} from '@/components/svg/VSEmblem';
import {CrownIcon} from '@/components/svg/CrownIcon';
import {animals, animalsMap} from '@/data/animals';
import {arenaStats} from '@/data/arenaStats';
import {useArena} from '@/hooks/useArena';
import {useBattleHistory} from '@/hooks/useBattleHistory';
import {Animal} from '@/types';
import {
  biomeGradients,
  colors,
  radius,
  spacing,
  typography,
  elevation,
  easings,
} from '@/theme';

function AnimatedBar({
  value,
  maxValue,
  isWinner,
  revealed,
  delay,
  gradientColors,
}: {
  value: number;
  maxValue: number;
  isWinner: boolean;
  revealed: boolean;
  delay: number;
  gradientColors: [string, string];
}) {
  const width = useSharedValue(0);
  const targetPercent = Math.min((value / maxValue) * 100, 100);

  useEffect(() => {
    if (revealed) {
      width.value = withDelay(
        delay,
        withTiming(targetPercent, {
          duration: 800,
          easing: easings.dramatic,
        }),
      );
    } else {
      width.value = 0;
    }
  }, [revealed]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${width.value}%`,
  }));

  return (
    <View style={barStyles.track}>
      <Animated.View style={[barStyles.fill, animatedStyle]}>
        <LinearGradient
          colors={
            revealed
              ? isWinner
                ? [colors.statWin, '#3A8A62']
                : [colors.statLose + 'CC', colors.statLose + '88']
              : gradientColors
          }
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={barStyles.gradient}
        />
      </Animated.View>
    </View>
  );
}

const barStyles = StyleSheet.create({
  track: {
    height: 20,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: radius.full,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: radius.full,
    overflow: 'hidden',
    minWidth: 4,
  },
  gradient: {
    flex: 1,
  },
});

const TAB_BAR_HEIGHT = 100;

export function ArenaBattleScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();
  const {addResult} = useBattleHistory();
  const arena = useArena();
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (arena.phase === 'idle') {
      arena.startBattle();
    }
  }, []);

  // Handle preselected animal (from catalog)
  useEffect(() => {
    if (route.params?.preselectedAnimalId && arena.phase === 'pickingA') {
      const animal = animalsMap.get(route.params.preselectedAnimalId);
      if (animal) {
        arena.pickAnimalA(animal);
      }
    }
  }, [route.params?.preselectedAnimalId, arena.phase]);

  // Handle random battle
  useEffect(() => {
    if (
      route.params?.randomAnimalAId &&
      route.params?.randomAnimalBId &&
      arena.phase === 'pickingA'
    ) {
      const animalA = animalsMap.get(route.params.randomAnimalAId);
      const animalB = animalsMap.get(route.params.randomAnimalBId);
      if (animalA && animalB) {
        arena.pickAnimalA(animalA);
        setTimeout(() => arena.pickAnimalB(animalB), 100);
      }
    }
  }, [route.params?.randomAnimalAId, arena.phase]);

  const filteredAnimals = animals
    .filter(a => {
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        a.name.toLowerCase().includes(q) ||
        a.nameRu.toLowerCase().includes(q)
      );
    })
    .filter(a => {
      if (arena.phase === 'pickingB' && arena.animalA) {
        return a.id !== arena.animalA.id;
      }
      return true;
    });

  const handlePickAnimal = useCallback(
    (animal: Animal) => {
      if (arena.phase === 'pickingA') {
        arena.pickAnimalA(animal);
        setSearch('');
      } else if (arena.phase === 'pickingB') {
        arena.pickAnimalB(animal);
        setSearch('');
      }
    },
    [arena.phase],
  );

  useEffect(() => {
    if (arena.phase === 'vsReveal') {
      const timer = setTimeout(() => arena.startComparing(), 2500);
      return () => clearTimeout(timer);
    }
  }, [arena.phase]);

  useEffect(() => {
    if (arena.phase === 'winner') {
      const result = arena.getBattleResult();
      if (result) addResult(result);
    }
  }, [arena.phase]);

  // --- PICKING PHASE ---
  if (arena.phase === 'pickingA' || arena.phase === 'pickingB') {
    return (
      <ScreenContainer>
        <View style={styles.pickHeader}>
          <AnimatedPressable
            onPress={() => navigation.goBack()}
            style={styles.backBtn}>
            <Text style={styles.backText}>‹</Text>
          </AnimatedPressable>
          <View style={{flex: 1}}>
            <Text style={styles.pickTitle}>
              {arena.phase === 'pickingA'
                ? 'Choose Fighter #1'
                : 'Choose Fighter #2'}
            </Text>
            <Text style={styles.pickHint}>
              {arena.phase === 'pickingA'
                ? 'Pick any animal to enter the arena'
                : 'Now pick an opponent to battle against'}
            </Text>
          </View>
          <View style={styles.stepIndicator}>
            <Text style={styles.stepIndicatorText}>
              {arena.phase === 'pickingA' ? '1/2' : '2/2'}
            </Text>
          </View>
        </View>

        {arena.phase === 'pickingB' && arena.animalA && (
          <Animated.View entering={FadeInDown.duration(300)}>
            <GlassCard elevated style={styles.selectedCard}>
              <View style={styles.selectedInner}>
                <View style={styles.selectedEmojiWrap}>
                  <Text style={styles.selectedEmoji}>
                    {arena.animalA.emoji}
                  </Text>
                </View>
                <View style={styles.selectedInfo}>
                  <Text style={styles.selectedName}>{arena.animalA.name}</Text>
                  <Text style={styles.selectedSub}>{arena.animalA.nameRu}</Text>
                </View>
                <Text style={styles.vsText}>VS ???</Text>
              </View>
            </GlassCard>
          </Animated.View>
        )}

        <SearchInput
          value={search}
          onChangeText={setSearch}
          placeholder="Find an animal..."
        />

        <FlatList
          data={filteredAnimals}
          numColumns={3}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.pickGrid}
          columnWrapperStyle={styles.pickRow}
          renderItem={({item}) => (
            <AnimatedPressable
              onPress={() => handlePickAnimal(item)}
              style={styles.pickCard}>
              <LinearGradient
                colors={[
                  (biomeGradients[item.biome]?.[0] ?? '#333') + '35',
                  (biomeGradients[item.biome]?.[1] ?? '#222') + '10',
                ]}
                style={styles.pickGradient}>
                <Text style={styles.pickEmoji}>{item.emoji}</Text>
                <Text style={styles.pickName} numberOfLines={1}>
                  {item.name}
                </Text>
              </LinearGradient>
            </AnimatedPressable>
          )}
        />
      </ScreenContainer>
    );
  }

  // --- VS REVEAL ---
  if (arena.phase === 'vsReveal' && arena.animalA && arena.animalB) {
    const gradA = biomeGradients[arena.animalA.biome];
    const gradB = biomeGradients[arena.animalB.biome];

    return (
      <View style={styles.vsContainer}>
        <Animated.View
          entering={SlideInLeft.duration(600)}
          style={styles.vsHalf}>
          <LinearGradient
            colors={[gradA[0] + '50', gradA[1] + '20', colors.background]}
            style={styles.vsGradient}>
            <Text style={styles.vsEmoji}>{arena.animalA.emoji}</Text>
            <Text style={styles.vsName}>{arena.animalA.name}</Text>
          </LinearGradient>
        </Animated.View>

        <Animated.View
          entering={ZoomIn.delay(400).duration(500).springify()}
          style={styles.vsCenter}>
          <LinearGradient
            colors={[colors.vsFireStart + '80', colors.vsFireEnd + '80']}
            style={styles.vsBadge}>
            <VSEmblem size={60} />
          </LinearGradient>
        </Animated.View>

        <Animated.View
          entering={SlideInRight.duration(600)}
          style={styles.vsHalf}>
          <LinearGradient
            colors={[colors.background, gradB[0] + '20', gradB[1] + '50']}
            style={styles.vsGradient}>
            <Text style={styles.vsEmoji}>{arena.animalB.emoji}</Text>
            <Text style={styles.vsName}>{arena.animalB.name}</Text>
          </LinearGradient>
        </Animated.View>

        <Animated.View
          entering={FadeIn.delay(800).duration(400)}
          style={styles.vsBottomLabel}>
          <Text style={styles.vsBottomText}>5 stats will be compared...</Text>
        </Animated.View>
      </View>
    );
  }

  // --- COMPARING ---
  if (arena.phase === 'comparing' && arena.animalA && arena.animalB) {
    const stat = arenaStats[arena.currentStatIndex];
    const valA = arena.animalA.stats[stat.key];
    const valB = arena.animalB.stats[stat.key];
    const revealed = arena.revealedStats[arena.currentStatIndex];
    const gradA = biomeGradients[arena.animalA.biome];
    const gradB = biomeGradients[arena.animalB.biome];

    return (
      <ScreenContainer padded>
        {/* Score header */}
        <View style={styles.compareHeader}>
          <View style={styles.compareAnimal}>
            <LinearGradient
              colors={[gradA[0] + '40', gradA[1] + '15']}
              style={styles.compareEmojiWrap}>
              <Text style={styles.compareEmoji}>{arena.animalA.emoji}</Text>
            </LinearGradient>
            <Text style={styles.compareName} numberOfLines={1}>
              {arena.animalA.name}
            </Text>
          </View>
          <View style={styles.compareScore}>
            <Text style={styles.scoreText}>
              {arena.scoreA} : {arena.scoreB}
            </Text>
          </View>
          <View style={styles.compareAnimal}>
            <LinearGradient
              colors={[gradB[0] + '40', gradB[1] + '15']}
              style={styles.compareEmojiWrap}>
              <Text style={styles.compareEmoji}>{arena.animalB.emoji}</Text>
            </LinearGradient>
            <Text style={styles.compareName} numberOfLines={1}>
              {arena.animalB.name}
            </Text>
          </View>
        </View>

        {/* Round indicator */}
        <Animated.View
          entering={FadeIn.duration(300)}
          style={styles.roundBadge}>
          <Text style={styles.roundText}>
            Round {arena.currentStatIndex + 1} of {arenaStats.length}
          </Text>
        </Animated.View>

        {/* Stat card */}
        <Animated.View
          entering={FadeInDown.duration(400)}
          key={arena.currentStatIndex}
          style={styles.statCard}>
          <GlassCard elevated>
            <View style={styles.statInner}>
              <Text style={styles.statIcon}>{stat.icon}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
              <Text style={styles.statDesc}>
                {!revealed
                  ? 'Who has the higher value?'
                  : 'Higher value wins the round'}
              </Text>

              {/* Bar A */}
              <View style={styles.barSection}>
                <View style={styles.barLabelRow}>
                  <Text style={styles.barAnimalName}>{arena.animalA.name}</Text>
                  <Text
                    style={[
                      styles.barValue,
                      revealed && valA >= valB && {color: colors.statWin},
                    ]}>
                    {revealed ? `${valA}${stat.unit}` : '???'}
                  </Text>
                </View>
                <AnimatedBar
                  value={valA}
                  maxValue={stat.maxValue}
                  isWinner={valA >= valB}
                  revealed={revealed}
                  delay={200}
                  gradientColors={gradA as [string, string]}
                />

                <View style={{height: spacing.md}} />

                {/* Bar B */}
                <View style={styles.barLabelRow}>
                  <Text style={styles.barAnimalName}>{arena.animalB.name}</Text>
                  <Text
                    style={[
                      styles.barValue,
                      revealed && valB >= valA && {color: colors.statWin},
                    ]}>
                    {revealed ? `${valB}${stat.unit}` : '???'}
                  </Text>
                </View>
                <AnimatedBar
                  value={valB}
                  maxValue={stat.maxValue}
                  isWinner={valB >= valA}
                  revealed={revealed}
                  delay={400}
                  gradientColors={gradB as [string, string]}
                />
              </View>

              {revealed && valA !== valB && (
                <Animated.View
                  entering={FadeIn.delay(600)}
                  style={styles.resultBadge}>
                  <LinearGradient
                    colors={[colors.statWin + '30', colors.statWin + '10']}
                    style={styles.resultGradient}>
                    <Text style={styles.statResult}>
                      {valA > valB
                        ? `${arena.animalA?.name} wins this round!`
                        : `${arena.animalB?.name} wins this round!`}
                    </Text>
                  </LinearGradient>
                </Animated.View>
              )}
              {revealed && valA === valB && (
                <Animated.View entering={FadeIn.delay(600)}>
                  <Text style={[styles.statResult, {color: colors.statTie}]}>
                    Tied! No points awarded
                  </Text>
                </Animated.View>
              )}
            </View>
          </GlassCard>
        </Animated.View>

        <View style={[
          styles.compareActions,
          {marginBottom: TAB_BAR_HEIGHT + insets.bottom},
        ]}>
          {!revealed ? (
            <AnimatedPressable onPress={arena.revealStat} scaleDown={0.95}>
              <LinearGradient
                colors={[colors.primary, colors.primaryDark]}
                style={styles.actionBtn}>
                <Text style={styles.actionBtnText}>Reveal Stats</Text>
              </LinearGradient>
            </AnimatedPressable>
          ) : (
            <AnimatedPressable onPress={arena.nextStat} scaleDown={0.95}>
              <LinearGradient
                colors={[colors.vsFireStart, colors.vsFireEnd]}
                style={styles.actionBtn}>
                <Text style={styles.actionBtnText}>
                  {arena.currentStatIndex < arenaStats.length - 1
                    ? 'Next Round →'
                    : 'See Winner'}
                </Text>
              </LinearGradient>
            </AnimatedPressable>
          )}

          {/* Progress dots */}
          <View style={styles.dots}>
            {arenaStats.map((s, i) => (
              <View key={i} style={styles.dotWrap}>
                <View
                  style={[
                    styles.dot,
                    i === arena.currentStatIndex && styles.dotActive,
                    i < arena.currentStatIndex && styles.dotDone,
                  ]}
                />
                <Text style={styles.dotLabel}>{s.icon}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScreenContainer>
    );
  }

  // --- WINNER ---
  if (arena.phase === 'winner' && arena.animalA && arena.animalB) {
    const winner = arena.getWinner();
    const winnerAnimal =
      winner === 'A'
        ? arena.animalA
        : winner === 'B'
          ? arena.animalB
          : null;
    const isTie = winner === 'tie';
    const winnerGrad = winnerAnimal
      ? biomeGradients[winnerAnimal.biome]
      : [colors.background, colors.backgroundLight];

    return (
      <View style={styles.winnerBg}>
        <LinearGradient
          colors={[winnerGrad[0] + '30', colors.background, colors.background]}
          style={StyleSheet.absoluteFill}
        />
        <ScreenContainer
          padded
          gradient={[colors.transparent, colors.transparent]}>
          <Animated.View
            entering={FadeInUp.duration(600)}
            style={styles.winnerContainer}>
            {winnerAnimal && (
              <>
                <Animated.View entering={ZoomIn.delay(200).duration(500)}>
                  <CrownIcon size={64} color={colors.winnerGoldStart} />
                </Animated.View>
                <Text style={styles.winnerLabel}>WINNER</Text>
                <Animated.Text
                  entering={ZoomIn.delay(400).duration(500).springify()}
                  style={styles.winnerEmoji}>
                  {winnerAnimal.emoji}
                </Animated.Text>
                <Text style={styles.winnerName}>{winnerAnimal.name}</Text>
                <Text style={styles.winnerSub}>
                  Won {Math.max(arena.scoreA, arena.scoreB)} of{' '}
                  {arenaStats.length} rounds
                </Text>
              </>
            )}
            {isTie && (
              <>
                <Animated.Text
                  entering={ZoomIn.delay(200).duration(500)}
                  style={styles.winnerEmoji}>
                  🤝
                </Animated.Text>
                <Text style={styles.winnerLabel}>IT'S A TIE!</Text>
                <Text style={styles.winnerSub}>
                  Both animals won {arena.scoreA} rounds each
                </Text>
              </>
            )}

            <Animated.View
              entering={FadeInDown.delay(600).duration(400)}
              style={styles.finalScoreCard}>
              <GlassCard elevated>
                <View style={styles.finalScore}>
                  <View style={styles.finalAnimal}>
                    <Text style={styles.finalEmoji}>
                      {arena.animalA.emoji}
                    </Text>
                    <Text style={styles.finalName} numberOfLines={1}>
                      {arena.animalA.name}
                    </Text>
                  </View>
                  <View style={styles.finalScoreCenter}>
                    <Text style={styles.finalScoreText}>
                      {arena.scoreA} : {arena.scoreB}
                    </Text>
                  </View>
                  <View
                    style={[styles.finalAnimal, {alignItems: 'flex-end'}]}>
                    <Text style={styles.finalEmoji}>
                      {arena.animalB.emoji}
                    </Text>
                    <Text style={styles.finalName} numberOfLines={1}>
                      {arena.animalB.name}
                    </Text>
                  </View>
                </View>
              </GlassCard>
            </Animated.View>

            <Animated.View
              entering={FadeInDown.delay(800).duration(400)}
              style={styles.winnerActions}>
              <AnimatedPressable
                onPress={() => {
                  arena.reset();
                  arena.startBattle();
                }}
                scaleDown={0.95}
                style={{flex: 1}}>
                <LinearGradient
                  colors={[colors.vsFireStart, colors.vsFireEnd]}
                  style={styles.actionBtn}>
                  <Text style={styles.actionBtnText}>New Battle</Text>
                </LinearGradient>
              </AnimatedPressable>
              <AnimatedPressable
                onPress={() => navigation.goBack()}
                scaleDown={0.95}
                style={{flex: 1}}>
                <View style={styles.secondaryBtn}>
                  <Text style={styles.secondaryBtnText}>Back</Text>
                </View>
              </AnimatedPressable>
            </Animated.View>
          </Animated.View>
        </ScreenContainer>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  pickHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.glass,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backText: {
    fontSize: 24,
    color: colors.textPrimary,
  },
  pickTitle: {
    ...typography.h2,
  },
  pickHint: {
    ...typography.micro,
    color: colors.textMuted,
    marginTop: 2,
  },
  stepIndicator: {
    backgroundColor: colors.primary + '20',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.md,
  },
  stepIndicatorText: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '700',
  },
  selectedCard: {
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  selectedInner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.md,
  },
  selectedEmojiWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedEmoji: {
    fontSize: 28,
  },
  selectedInfo: {
    flex: 1,
  },
  selectedName: {
    ...typography.h3,
  },
  selectedSub: {
    ...typography.micro,
    color: colors.textMuted,
  },
  vsText: {
    ...typography.h3,
    color: colors.vsFireStart,
  },
  pickGrid: {
    paddingTop: spacing.md,
    paddingBottom: 120,
  },
  pickRow: {
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  pickCard: {
    flex: 1,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    overflow: 'hidden',
  },
  pickGradient: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.sm,
    minHeight: 95,
    gap: spacing.xs,
  },
  pickEmoji: {
    fontSize: 34,
  },
  pickName: {
    ...typography.micro,
    color: colors.textPrimary,
    textAlign: 'center',
    fontWeight: '600',
  },
  // VS
  vsContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.background,
  },
  vsHalf: {
    flex: 1,
  },
  vsGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  vsCenter: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  vsBadge: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.vsFireStart + '60',
  },
  vsEmoji: {
    fontSize: 72,
  },
  vsName: {
    ...typography.h2,
    textAlign: 'center',
    paddingHorizontal: spacing.sm,
  },
  vsBottomLabel: {
    position: 'absolute',
    bottom: 60,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  vsBottomText: {
    ...typography.caption,
    color: colors.textMuted,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  // Comparing
  compareHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  compareAnimal: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.sm,
  },
  compareEmojiWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compareEmoji: {
    fontSize: 32,
  },
  compareName: {
    ...typography.caption,
    color: colors.textPrimary,
    textAlign: 'center',
    fontWeight: '600',
  },
  compareScore: {
    paddingHorizontal: spacing.md,
  },
  scoreText: {
    ...typography.hero,
    color: colors.textAccent,
  },
  roundBadge: {
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  roundText: {
    ...typography.caption,
    color: colors.textMuted,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  statCard: {
    flex: 1,
  },
  statInner: {
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.md,
  },
  statIcon: {
    fontSize: 44,
  },
  statLabel: {
    ...typography.h2,
    textAlign: 'center',
  },
  statDesc: {
    ...typography.micro,
    color: colors.textMuted,
    textAlign: 'center',
  },
  barSection: {
    width: '100%',
  },
  barLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  barAnimalName: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  barValue: {
    ...typography.h3,
    fontSize: 16,
  },
  resultBadge: {
    borderRadius: radius.lg,
    overflow: 'hidden',
  },
  resultGradient: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.lg,
  },
  statResult: {
    ...typography.h3,
    color: colors.statWin,
    textAlign: 'center',
  },
  compareActions: {
    marginTop: spacing.lg,
  },
  actionBtn: {
    borderRadius: radius.xl,
    paddingVertical: spacing.md,
    alignItems: 'center',
    ...elevation.md,
  },
  actionBtnText: {
    ...typography.h3,
    color: colors.white,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  dotWrap: {
    alignItems: 'center',
    gap: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  dotActive: {
    backgroundColor: colors.primary,
    width: 24,
    borderRadius: 4,
  },
  dotDone: {
    backgroundColor: colors.statWin,
  },
  dotLabel: {
    fontSize: 12,
  },
  // Winner
  winnerBg: {
    flex: 1,
    backgroundColor: colors.background,
  },
  winnerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  winnerLabel: {
    ...typography.h1,
    color: colors.winnerGoldStart,
    letterSpacing: 6,
    textTransform: 'uppercase',
  },
  winnerEmoji: {
    fontSize: 96,
  },
  winnerName: {
    ...typography.hero,
    textAlign: 'center',
  },
  winnerSub: {
    ...typography.bodySmall,
    color: colors.textMuted,
    textAlign: 'center',
  },
  finalScoreCard: {
    width: '100%',
    marginTop: spacing.md,
  },
  finalScore: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
  },
  finalAnimal: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
  },
  finalEmoji: {
    fontSize: 36,
  },
  finalName: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  finalScoreCenter: {
    paddingHorizontal: spacing.md,
  },
  finalScoreText: {
    ...typography.hero,
    color: colors.textAccent,
  },
  winnerActions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.lg,
    width: '100%',
  },
  secondaryBtn: {
    borderRadius: radius.xl,
    paddingVertical: spacing.md,
    alignItems: 'center',
    backgroundColor: colors.glass,
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },
  secondaryBtnText: {
    ...typography.h3,
    color: colors.textSecondary,
  },
});
