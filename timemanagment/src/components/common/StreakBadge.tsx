import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useUserStore } from '../../stores/useUserStore';
import { Colors, borderRadius } from '../../app/theme';

function FlameIcon({ size = 16 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M12 2c0 4-4 6-4 10a4 4 0 008 0c0-4-4-6-4-10z" fill="#C87E5A" />
      <Path d="M12 8c0 2-2 3-2 5a2 2 0 004 0c0-2-2-3-2-5z" fill="#D4A95A" />
    </Svg>
  );
}

export default function StreakBadge() {
  const streak = useUserStore(s => s.stats.currentStreak);
  if (streak === 0) return null;

  return (
    <View style={styles.container}>
      <FlameIcon size={streak >= 30 ? 18 : 16} />
      <Text style={styles.count}>{streak}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(200, 126, 90, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: borderRadius.full,
    gap: 3,
    borderWidth: 1,
    borderColor: 'rgba(200, 126, 90, 0.18)',
  },
  count: {
    color: '#A86840',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
