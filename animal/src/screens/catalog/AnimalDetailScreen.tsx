import React, {useCallback} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useRoute, useNavigation} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import {ScreenContainer} from '@/components/layout/ScreenContainer';
import {GlassCard} from '@/components/ui/GlassCard';
import {AnimatedPressable} from '@/components/ui/AnimatedPressable';
import {AnimalStatRow} from '@/components/animal/AnimalStatRow';
import {BiomeTag} from '@/components/animal/BiomeTag';
import {FavoritesIcon} from '@/components/svg/TabIcons';
import {animalsMap} from '@/data/animals';
import {categoryNames} from '@/data/biomes';
import {useFavorites} from '@/hooks/useFavorites';
import {
  formatSpeed,
  formatWeight,
  formatHeight,
  formatLifespan,
  formatDanger,
} from '@/utils/formatters';
import {
  biomeGradients,
  colors,
  radius,
  spacing,
  typography,
  elevation,
} from '@/theme';

export function AnimalDetailScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const {animalId} = route.params;
  const animal = animalsMap.get(animalId);
  const {isFavorite, toggleFavorite} = useFavorites();

  const goToBattle = useCallback(() => {
    navigation.navigate('Arena', {
      screen: 'ArenaBattle',
      params: {preselectedAnimalId: animalId},
    });
  }, [navigation, animalId]);

  if (!animal) {
    return (
      <ScreenContainer>
        <Text style={typography.h2}>Animal not found</Text>
      </ScreenContainer>
    );
  }

  const gradient = biomeGradients[animal.biome] ?? [colors.primary, colors.primaryDark];
  const fav = isFavorite(animal.id);

  return (
    <ScreenContainer padded={false}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}>
        {/* Hero */}
        <LinearGradient
          colors={[gradient[0] + '40', gradient[1] + '10', colors.background]}
          style={styles.hero}>
          <View style={styles.heroTop}>
            <AnimatedPressable
              onPress={() => navigation.goBack()}
              style={styles.backBtn}>
              <Text style={styles.backText}>‹</Text>
            </AnimatedPressable>
            <AnimatedPressable
              onPress={() => toggleFavorite(animal.id)}
              style={styles.favBtn}>
              <FavoritesIcon
                size={24}
                color={fav ? colors.danger : colors.textSecondary}
              />
            </AnimatedPressable>
          </View>
          <Text style={styles.heroEmoji}>{animal.emoji}</Text>
          <Text style={styles.heroName}>{animal.name}</Text>
          <Text style={styles.heroNameEn}>{animal.nameRu}</Text>
          <View style={styles.heroBadges}>
            <BiomeTag biome={animal.biome} size="medium" />
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>
                {categoryNames[animal.category]}
              </Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {/* Description */}
          <GlassCard style={styles.section}>
            <View style={styles.sectionInner}>
              <Text style={styles.sectionTitle}>Description</Text>
              <Text style={styles.description}>{animal.description}</Text>
            </View>
          </GlassCard>

          {/* Stats */}
          <GlassCard style={styles.section}>
            <View style={styles.sectionInner}>
              <Text style={styles.sectionTitle}>Stats</Text>
              <AnimalStatRow
                icon="⚡"
                label="Speed"
                value={formatSpeed(animal.stats.speedKmh)}
              />
              <AnimalStatRow
                icon="⚖️"
                label="Weight"
                value={formatWeight(animal.stats.weightKg)}
              />
              <AnimalStatRow
                icon="📏"
                label="Height"
                value={formatHeight(animal.stats.heightCm)}
              />
              <AnimalStatRow
                icon="⏳"
                label="Lifespan"
                value={formatLifespan(animal.stats.lifespanYears)}
              />
              <AnimalStatRow
                icon="☠️"
                label="Danger"
                value={formatDanger(animal.stats.dangerLevel)}
              />
              <AnimalStatRow icon="🍽️" label="Diet" value={animal.diet} />
              <AnimalStatRow
                icon="🌍"
                label="Habitat"
                value={animal.habitat}
              />
            </View>
          </GlassCard>

          {/* Fun Facts */}
          <GlassCard style={styles.section}>
            <View style={styles.sectionInner}>
              <Text style={styles.sectionTitle}>Fun Facts</Text>
              {animal.funFacts.map((fact, i) => (
                <View key={i} style={styles.factRow}>
                  <Text style={styles.factNumber}>{i + 1}</Text>
                  <Text style={styles.factText}>{fact}</Text>
                </View>
              ))}
            </View>
          </GlassCard>

          {/* Arena CTA */}
          <AnimatedPressable onPress={goToBattle} scaleDown={0.97}>
            <LinearGradient
              colors={[colors.vsFireStart, colors.vsFireEnd]}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 0}}
              style={styles.arenaBtn}>
              <Text style={styles.arenaBtnText}>⚔️ Send to battle!</Text>
            </LinearGradient>
          </AnimatedPressable>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingBottom: 120,
  },
  hero: {
    alignItems: 'center',
    paddingTop: spacing.xl,
    paddingBottom: spacing['2xl'],
    paddingHorizontal: spacing.md,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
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
    fontSize: 28,
    color: colors.textPrimary,
    marginTop: -2,
  },
  favBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.glass,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroEmoji: {
    fontSize: 80,
    marginBottom: spacing.md,
  },
  heroName: {
    ...typography.hero,
    textAlign: 'center',
  },
  heroNameEn: {
    ...typography.bodySmall,
    color: colors.textMuted,
    marginTop: spacing.xs,
  },
  heroBadges: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  categoryBadge: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  categoryText: {
    ...typography.caption,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  content: {
    paddingHorizontal: spacing.md,
    gap: spacing.md,
  },
  section: {
    overflow: 'hidden',
  },
  sectionInner: {
    padding: spacing.md,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.sm,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  factRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  factNumber: {
    ...typography.h3,
    color: colors.primary,
    width: 24,
  },
  factText: {
    ...typography.bodySmall,
    flex: 1,
    lineHeight: 22,
  },
  arenaBtn: {
    borderRadius: radius.xl,
    paddingVertical: spacing.md,
    alignItems: 'center',
    ...elevation.md,
  },
  arenaBtnText: {
    ...typography.h3,
    color: colors.white,
  },
});
