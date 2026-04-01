import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { useUserStore } from '../../stores/useUserStore';
import { Colors, borderRadius } from '../../app/theme';

function CoinIcon({ size = 16 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx="12" cy="12" r="10" fill="#C8A24E" />
      <Circle cx="12" cy="12" r="7" fill="#D4B05A" />
      <Path d="M10 8v8M14 8v8M9 10h6M9 14h6" stroke="#A08030" strokeWidth="1" strokeLinecap="round" />
    </Svg>
  );
}

export default function CoinDisplay() {
  const coins = useUserStore(s => s.stats.coins);

  return (
    <View style={styles.container}>
      <CoinIcon />
      <Text style={styles.amount}>{coins}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(200, 162, 78, 0.12)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: borderRadius.full,
    gap: 5,
    borderWidth: 1,
    borderColor: 'rgba(200, 162, 78, 0.2)',
  },
  amount: {
    color: '#8A7030',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
