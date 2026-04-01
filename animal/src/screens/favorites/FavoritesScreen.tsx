import React, {useMemo, useCallback} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {ScreenContainer} from '@/components/layout/ScreenContainer';
import {GlassCard} from '@/components/ui/GlassCard';
import {EmptyState} from '@/components/ui/EmptyState';
import {AnimatedPressable} from '@/components/ui/AnimatedPressable';
import {AnimalCard} from '@/components/animal/AnimalCard';
import {animalsMap} from '@/data/animals';
import {useFavorites} from '@/hooks/useFavorites';
import {useBattleHistory} from '@/hooks/useBattleHistory';
import {Animal} from '@/types';
import {colors, spacing, typography} from '@/theme';

export function FavoritesScreen() {
  const navigation = useNavigation<any>();
  const {favorites, toggleFavorite} = useFavorites();
  const {history} = useBattleHistory();

  const favoriteAnimals = useMemo(
    () =>
      favorites
        .map(id => animalsMap.get(id))
        .filter(Boolean) as Animal[],
    [favorites],
  );

  const onAnimalPress = useCallback(
    (animal: Animal) => {
      navigation.navigate('FavAnimalDetail', {animalId: animal.id});
    },
    [navigation],
  );

  const stats = useMemo(() => {
    const totalBattles = history.length;
    const wins = favorites.reduce((count, favId) => {
      return count + history.filter(b => b.winnerId === favId).length;
    }, 0);
    return {totalBattles, wins};
  }, [history, favorites]);

  return (
    <ScreenContainer>
      <Text style={styles.title}>Favorites</Text>
      <Text style={styles.subtitle}>
        {favorites.length} animals in your collection
      </Text>

      {/* Stats */}
      {(stats.totalBattles > 0 || favorites.length > 0) && (
        <GlassCard style={styles.statsCard}>
          <View style={styles.statsInner}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{favorites.length}</Text>
              <Text style={styles.statLabel}>Favorites</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.totalBattles}</Text>
              <Text style={styles.statLabel}>Battles</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.wins}</Text>
              <Text style={styles.statLabel}>Wins</Text>
            </View>
          </View>
        </GlassCard>
      )}

      {favoriteAnimals.length === 0 ? (
        <EmptyState
          emoji="💚"
          title="Nothing here yet"
          subtitle="Add animals to favorites by tapping the heart icon on an animal card"
        />
      ) : (
        <FlatList
          data={favoriteAnimals}
          renderItem={({item}) => (
            <AnimalCard animal={item} onPress={onAnimalPress} />
          )}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    ...typography.h1,
    marginTop: spacing.md,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.textMuted,
    marginBottom: spacing.md,
  },
  statsCard: {
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  statsInner: {
    flexDirection: 'row',
    padding: spacing.md,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
  },
  statValue: {
    ...typography.h2,
    color: colors.textAccent,
  },
  statLabel: {
    ...typography.micro,
    color: colors.textMuted,
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.glassBorder,
  },
  list: {
    paddingBottom: 120,
  },
});
