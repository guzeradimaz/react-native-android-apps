import React, {useMemo} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Animated, {FadeInDown, FadeInRight} from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import {ScreenContainer} from '@/components/layout/ScreenContainer';
import {GlassCard} from '@/components/ui/GlassCard';
import {AnimatedPressable} from '@/components/ui/AnimatedPressable';
import {BiomeTag} from '@/components/animal/BiomeTag';
import {PawPrintIcon} from '@/components/svg/PawPrintIcon';
import {animals} from '@/data/animals';
import {biomes} from '@/data/biomes';
import {biomeColors, biomeGradients, colors, radius, spacing, typography, elevation} from '@/theme';

const dailyFacts = [
  'Elephants are the only animals that cannot jump.',
  'A cheetah can accelerate to 100 km/h in just 3 seconds.',
  'An octopus has three hearts and blue blood.',
  'Dolphins sleep with one eye open.',
  'Hummingbirds are the only birds that can fly backwards.',
  'Giraffes and humans have the same number of neck vertebrae — 7.',
  'Crocodiles cannot stick out their tongues.',
  'Penguins propose by gifting a pebble.',
  'Jellyfish are 95% water.',
  'Polar bears actually have black skin under their white fur.',
  'Chameleons change color for communication, not camouflage.',
  'Sharks have existed longer than trees.',
  'Sea otters hold hands while sleeping to stay together.',
  'A snail has about 25,000 teeth.',
  'Cats cannot taste sweetness.',
  'The peregrine falcon is the fastest animal on Earth (390 km/h in a dive).',
  'The narwhal is the only whale with a tusk.',
  'Dragonflies can fly in any direction, including sideways.',
  'Flamingos are pink because of the shrimp they eat.',
  'Koalas sleep up to 22 hours a day.',
  'Ants can carry 50 times their own body weight.',
  'Humpback whales sing songs that can last for hours.',
  'Squids have the largest eyes in the animal kingdom.',
  'Wolves are monogamous and mate for life.',
  'Snow leopards cannot roar.',
  'Sea turtles remember the beach where they were born.',
  'Parrots give names to their chicks.',
  'Butterflies taste with their feet.',
  'Axolotls can regenerate limbs and even parts of their brain.',
  'Meerkats post sentries that warn the group of danger.',
];

export function HomeScreen() {
  const navigation = useNavigation<any>();

  const dayIndex = Math.floor(Date.now() / 86400000) % dailyFacts.length;
  const dailyFact = dailyFacts[dayIndex];

  const featuredAnimal = useMemo(() => {
    const idx = Math.floor(Date.now() / 86400000) % animals.length;
    return animals[idx];
  }, []);

  const featuredGradient = biomeGradients[featuredAnimal.biome];

  return (
    <ScreenContainer>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}>
        {/* Header */}
        <Animated.View
          entering={FadeInDown.duration(500)}
          style={styles.header}>
          <View style={styles.titleRow}>
            <PawPrintIcon size={28} color={colors.primary} />
            <Text style={styles.title}>Animal World</Text>
          </View>
          <Text style={styles.subtitle}>Discover the amazing world of nature</Text>
        </Animated.View>

        {/* Daily Fact */}
        <Animated.View entering={FadeInDown.delay(100).duration(500)}>
          <GlassCard style={styles.factCard}>
            <LinearGradient
              colors={[colors.primary + '40', colors.primary + '00']}
              start={{x: 0, y: 0}}
              end={{x: 0.03, y: 0}}
              style={styles.factAccent}
            />
            <View style={styles.factInner}>
              <Text style={styles.factLabel}>💡 Fact of the Day</Text>
              <Text style={styles.factText}>{dailyFact}</Text>
            </View>
          </GlassCard>
        </Animated.View>

        {/* Featured Animal */}
        <Animated.View entering={FadeInDown.delay(200).duration(500)}>
          <Text style={styles.sectionTitle}>Animal of the Day</Text>
          <AnimatedPressable
            onPress={() =>
              navigation.navigate('Catalog', {
                screen: 'AnimalDetail',
                params: {animalId: featuredAnimal.id},
              })
            }
            scaleDown={0.97}>
            <LinearGradient
              colors={[featuredGradient[0] + '60', featuredGradient[1] + '25', colors.background + '00']}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 1}}
              style={styles.featuredCard}>
              <View style={styles.featuredEmojiWrap}>
                <Text style={styles.featuredEmoji}>{featuredAnimal.emoji}</Text>
              </View>
              <View style={styles.featuredInfo}>
                <Text style={styles.featuredName}>{featuredAnimal.name}</Text>
                <Text style={styles.featuredNameEn}>{featuredAnimal.nameRu}</Text>
                <BiomeTag biome={featuredAnimal.biome} />
              </View>
              <Text style={styles.chevron}>›</Text>
            </LinearGradient>
          </AnimatedPressable>
        </Animated.View>

        {/* Quick Arena */}
        <Animated.View entering={FadeInDown.delay(300).duration(500)}>
          <AnimatedPressable
            onPress={() =>
              navigation.navigate('Arena', {screen: 'ArenaBattle'})
            }
            scaleDown={0.97}>
            <LinearGradient
              colors={[colors.vsFireStart, colors.vsFireEnd]}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 0}}
              style={styles.arenaCard}>
              <View style={styles.arenaEmojiWrap}>
                <Text style={styles.arenaEmoji}>⚔️</Text>
              </View>
              <View style={styles.arenaTextWrap}>
                <Text style={styles.arenaTitle}>Animal Arena</Text>
                <Text style={styles.arenaSubtitle}>
                  Who will win? Find out now!
                </Text>
              </View>
              <Text style={styles.arenaArrow}>→</Text>
            </LinearGradient>
          </AnimatedPressable>
        </Animated.View>

        {/* Biomes */}
        <Animated.View entering={FadeInDown.delay(400).duration(500)}>
          <Text style={styles.sectionTitle}>Biomes</Text>
        </Animated.View>
        <View style={styles.biomesGrid}>
          {biomes.map((biome, index) => {
            const count = animals.filter(a => a.biome === biome.id).length;
            const grad = biomeGradients[biome.id];
            return (
              <Animated.View
                key={biome.id}
                entering={FadeInDown.delay(450 + index * 80).duration(400)}
                style={styles.biomeCard}>
                <AnimatedPressable
                  onPress={() =>
                    navigation.navigate('Catalog', {
                      screen: 'CatalogList',
                      params: {biome: biome.id},
                    })
                  }>
                  <LinearGradient
                    colors={[grad[0] + '50', grad[1] + '18']}
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 1}}
                    style={styles.biomeGradient}>
                    <Text style={styles.biomeEmoji}>{biome.emoji}</Text>
                    <Text style={styles.biomeName}>{biome.name}</Text>
                    <Text style={styles.biomeCount}>{count} species</Text>
                  </LinearGradient>
                </AnimatedPressable>
              </Animated.View>
            );
          })}
        </View>

        {/* Quick stats */}
        <Animated.View entering={FadeInDown.delay(900).duration(400)}>
          <GlassCard style={styles.quickStats}>
            <View style={styles.quickStatsInner}>
              <View style={styles.quickStatItem}>
                <Text style={styles.quickStatValue}>{animals.length}</Text>
                <Text style={styles.quickStatLabel}>Animals</Text>
              </View>
              <View style={styles.quickStatDivider} />
              <View style={styles.quickStatItem}>
                <Text style={styles.quickStatValue}>{biomes.length}</Text>
                <Text style={styles.quickStatLabel}>Biomes</Text>
              </View>
              <View style={styles.quickStatDivider} />
              <View style={styles.quickStatItem}>
                <Text style={styles.quickStatValue}>5</Text>
                <Text style={styles.quickStatLabel}>Stats</Text>
              </View>
            </View>
          </GlassCard>
        </Animated.View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingBottom: 120,
    gap: spacing.md,
  },
  header: {
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: {
    ...typography.h1,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  factCard: {
    overflow: 'hidden',
    position: 'relative',
  },
  factAccent: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    borderTopLeftRadius: radius.xl,
    borderBottomLeftRadius: radius.xl,
  },
  factInner: {
    padding: spacing.md,
    paddingLeft: spacing.lg,
  },
  factLabel: {
    ...typography.caption,
    color: colors.textAccent,
    marginBottom: spacing.sm,
    fontWeight: '700',
  },
  factText: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  sectionTitle: {
    ...typography.h2,
    marginTop: spacing.sm,
  },
  featuredCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  featuredEmojiWrap: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  featuredEmoji: {
    fontSize: 40,
  },
  featuredInfo: {
    flex: 1,
    gap: spacing.xs,
  },
  featuredName: {
    ...typography.h2,
  },
  featuredNameEn: {
    ...typography.caption,
    color: colors.textMuted,
  },
  chevron: {
    fontSize: 28,
    color: colors.textMuted,
  },
  arenaCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: radius.xl,
    gap: spacing.md,
    ...elevation.lg,
  },
  arenaEmojiWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arenaEmoji: {
    fontSize: 28,
  },
  arenaTextWrap: {
    flex: 1,
  },
  arenaTitle: {
    ...typography.h3,
    color: colors.white,
  },
  arenaSubtitle: {
    ...typography.bodySmall,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  arenaArrow: {
    ...typography.h2,
    color: 'rgba(255,255,255,0.6)',
  },
  biomesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  biomeCard: {
    width: '48%',
    flexGrow: 1,
  },
  biomeGradient: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    padding: spacing.md,
    alignItems: 'center',
    gap: spacing.xs,
    minHeight: 110,
    justifyContent: 'center',
  },
  biomeEmoji: {
    fontSize: 36,
  },
  biomeName: {
    ...typography.h3,
    fontSize: 15,
  },
  biomeCount: {
    ...typography.micro,
    color: colors.textMuted,
  },
  quickStats: {
    overflow: 'hidden',
  },
  quickStatsInner: {
    flexDirection: 'row',
    padding: spacing.lg,
  },
  quickStatItem: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
  },
  quickStatValue: {
    ...typography.h1,
    color: colors.textAccent,
  },
  quickStatLabel: {
    ...typography.micro,
    color: colors.textMuted,
  },
  quickStatDivider: {
    width: 1,
    backgroundColor: colors.glassBorder,
  },
});
