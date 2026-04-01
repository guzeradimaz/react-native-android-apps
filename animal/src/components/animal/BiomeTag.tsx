import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {biomeGradients, radius, spacing, typography} from '@/theme';
import {biomesMap} from '@/data/biomes';
import {Biome} from '@/types';

interface BiomeTagProps {
  biome: Biome;
  size?: 'small' | 'medium';
}

export function BiomeTag({biome, size = 'small'}: BiomeTagProps) {
  const info = biomesMap.get(biome);
  const gradient = biomeGradients[biome];

  return (
    <LinearGradient
      colors={gradient ?? ['#666', '#444']}
      start={{x: 0, y: 0}}
      end={{x: 1, y: 0}}
      style={[styles.tag, size === 'medium' && styles.tagMedium]}>
      <Text style={styles.emoji}>{info?.emoji}</Text>
      <Text style={[styles.label, size === 'medium' && styles.labelMedium]}>
        {info?.name ?? biome}
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.full,
    gap: 4,
    alignSelf: 'flex-start',
  },
  tagMedium: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  emoji: {
    fontSize: 12,
  },
  label: {
    ...typography.micro,
    color: '#fff',
    fontWeight: '700',
  },
  labelMedium: {
    fontSize: 13,
  },
});
