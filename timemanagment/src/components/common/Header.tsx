import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, spacing, typography } from '../../app/theme';
import CoinDisplay from './CoinDisplay';
import StreakBadge from './StreakBadge';

interface HeaderProps {
  title: string;
  showCoins?: boolean;
  showStreak?: boolean;
  leftAction?: { icon: string; onPress: () => void };
  rightAction?: { icon: string; onPress: () => void };
}

export default function Header({
  title,
  showCoins = false,
  showStreak = false,
  leftAction,
  rightAction,
}: HeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing.sm }]}>
      <BlurView
        style={StyleSheet.absoluteFill}
        blurType="light"
        blurAmount={20}
        reducedTransparencyFallbackColor={Colors.backgroundDark}
      />
      <View style={styles.blurOverlay} />

      <View style={styles.row}>
        <View style={styles.left}>
          {leftAction && (
            <TouchableOpacity onPress={leftAction.onPress} style={styles.iconBtn}>
              <Text style={styles.iconText}>{leftAction.icon}</Text>
            </TouchableOpacity>
          )}
          <Text style={styles.title}>{title}</Text>
        </View>
        <View style={styles.right}>
          {showStreak && <StreakBadge />}
          {showCoins && <CoinDisplay />}
          {rightAction && (
            <TouchableOpacity onPress={rightAction.onPress} style={styles.iconBtn}>
              <Text style={styles.iconText}>{rightAction.icon}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    overflow: 'hidden',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.04)',
  },
  blurOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(240, 238, 233, 0.7)',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  title: {
    ...typography.h2,
    color: Colors.textPrimaryDark,
  },
  iconBtn: {
    padding: spacing.xs,
  },
  iconText: {
    fontSize: 22,
  },
});
