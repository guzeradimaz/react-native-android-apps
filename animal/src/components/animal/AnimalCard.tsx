import React, {memo} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {AnimatedPressable} from '@/components/ui/AnimatedPressable';
import {Badge} from '@/components/ui/Badge';
import {Animal} from '@/types';
import {biomeColors, biomeGradients, colors, radius, spacing, typography} from '@/theme';
import {biomesMap, categoryNames} from '@/data/biomes';

interface AnimalCardProps {
  animal: Animal;
  onPress: (animal: Animal) => void;
  compact?: boolean;
}

export const AnimalCard = memo(function AnimalCard({
  animal,
  onPress,
  compact,
}: AnimalCardProps) {
  const biome = biomesMap.get(animal.biome);
  const gradient = biomeGradients[animal.biome] ?? [colors.primary, colors.primaryDark];

  if (compact) {
    return (
      <AnimatedPressable
        onPress={() => onPress(animal)}
        style={styles.compactCard}>
        <Text style={styles.compactEmoji}>{animal.emoji}</Text>
        <Text style={styles.compactName} numberOfLines={1}>
          {animal.name}
        </Text>
      </AnimatedPressable>
    );
  }

  return (
    <AnimatedPressable onPress={() => onPress(animal)} style={styles.card}>
      <LinearGradient
        colors={[gradient[0] + '30', gradient[1] + '10']}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        style={styles.gradient}>
        <View style={styles.emojiContainer}>
          <Text style={styles.emoji}>{animal.emoji}</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.name}>{animal.name}</Text>
          <Text style={styles.nameRu}>{animal.nameRu}</Text>
          <View style={styles.badges}>
            <Badge
              label={biome?.name ?? animal.biome}
              color={biomeColors[animal.biome]}
              small
            />
            <Badge
              label={categoryNames[animal.category]}
              color={colors.textSecondary}
              small
            />
          </View>
        </View>
        <Text style={styles.arrowEmoji}>›</Text>
      </LinearGradient>
    </AnimatedPressable>
  );
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.glass,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    borderRadius: radius.xl,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  gradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.md,
  },
  emojiContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 28,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    ...typography.h3,
    fontSize: 16,
  },
  nameRu: {
    ...typography.caption,
    fontSize: 12,
    color: colors.textMuted,
  },
  badges: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginTop: 4,
  },
  arrowEmoji: {
    fontSize: 24,
    color: colors.textMuted,
  },
  compactCard: {
    backgroundColor: colors.glass,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    borderRadius: radius.lg,
    padding: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    width: 100,
    height: 90,
    gap: spacing.xs,
  },
  compactEmoji: {
    fontSize: 32,
  },
  compactName: {
    ...typography.micro,
    color: colors.textPrimary,
    textAlign: 'center',
  },
});
