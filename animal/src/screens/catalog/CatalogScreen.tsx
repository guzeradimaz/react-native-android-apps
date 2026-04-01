import React, {useState, useMemo, useCallback} from 'react';
import {FlatList, StyleSheet, Text, ScrollView, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {ScreenContainer} from '@/components/layout/ScreenContainer';
import {SearchInput} from '@/components/ui/SearchInput';
import {AnimatedPressable} from '@/components/ui/AnimatedPressable';
import {AnimalCard} from '@/components/animal/AnimalCard';
import {animals} from '@/data/animals';
import {biomes} from '@/data/biomes';
import {Animal, Biome} from '@/types';
import {biomeColors, colors, radius, spacing, typography} from '@/theme';

export function CatalogScreen() {
  const navigation = useNavigation<any>();
  const [search, setSearch] = useState('');
  const [selectedBiome, setSelectedBiome] = useState<Biome | null>(null);

  const filtered = useMemo(() => {
    let result = animals;
    if (selectedBiome) {
      result = result.filter(a => a.biome === selectedBiome);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        a =>
          a.name.toLowerCase().includes(q) ||
          a.nameRu.toLowerCase().includes(q),
      );
    }
    return result;
  }, [search, selectedBiome]);

  const onAnimalPress = useCallback(
    (animal: Animal) => {
      navigation.navigate('AnimalDetail', {animalId: animal.id});
    },
    [navigation],
  );

  const renderItem = useCallback(
    ({item}: {item: Animal}) => (
      <AnimalCard animal={item} onPress={onAnimalPress} />
    ),
    [onAnimalPress],
  );

  return (
    <ScreenContainer>
      <Text style={styles.title}>Encyclopedia</Text>
      <Text style={styles.subtitle}>
        {animals.length} animal species
      </Text>

      <View style={styles.searchWrap}>
        <SearchInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search animals..."
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filters}
        contentContainerStyle={styles.filtersContent}>
        <AnimatedPressable
          onPress={() => setSelectedBiome(null)}
          style={[
            styles.chip,
            !selectedBiome && styles.chipActive,
          ]}>
          <Text
            style={[
              styles.chipText,
              !selectedBiome && styles.chipTextActive,
            ]}>
            All
          </Text>
        </AnimatedPressable>
        {biomes.map(biome => (
          <AnimatedPressable
            key={biome.id}
            onPress={() =>
              setSelectedBiome(prev =>
                prev === biome.id ? null : biome.id,
              )
            }
            style={[
              styles.chip,
              selectedBiome === biome.id && {
                backgroundColor: biomeColors[biome.id] + '30',
                borderColor: biomeColors[biome.id] + '60',
              },
            ]}>
            <Text style={styles.chipEmoji}>{biome.emoji}</Text>
            <Text
              style={[
                styles.chipText,
                selectedBiome === biome.id && {
                  color: biomeColors[biome.id],
                },
              ]}>
              {biome.name}
            </Text>
          </AnimatedPressable>
        ))}
      </ScrollView>

      <FlatList
        data={filtered}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    ...typography.h1,
    marginTop: spacing.md,
  },
  subtitle: {
    ...typography.caption,
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },
  searchWrap: {
    marginBottom: spacing.sm,
  },
  filters: {
    maxHeight: 44,
    marginBottom: spacing.md,
  },
  filtersContent: {
    gap: spacing.sm,
    paddingRight: spacing.md,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.glass,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.xs,
    height: 32,
    marginBottom: 10,
    paddingBottom: 4,
    paddingTop: -2
  },
  chipActive: {
    backgroundColor: colors.primary + '30',
    borderColor: colors.primary + '60',
  },
  chipText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  chipTextActive: {
    color: colors.primary,
  },
  chipEmoji: {
    fontSize: 14,
  },
  list: {
    paddingBottom: 100,
  },
});
