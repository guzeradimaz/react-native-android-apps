import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, spacing, borderRadius } from '../../app/theme';

interface DurationPickerProps {
  selected: number;
  onSelect: (minutes: number) => void;
}

const PRESETS = [
  { label: '15s', value: 0.25 },
  { label: '15m', value: 15 },
  { label: '25m', value: 25 },
  { label: '45m', value: 45 },
  { label: '60m', value: 60 },
];

export default function DurationPicker({ selected, onSelect }: DurationPickerProps) {
  return (
    <View style={styles.container}>
      {PRESETS.map(p => (
        <TouchableOpacity
          key={p.value}
          onPress={() => onSelect(p.value)}
          style={[styles.chip, selected === p.value && styles.chipActive]}
          activeOpacity={0.7}
        >
          <Text style={[styles.text, selected === p.value && styles.textActive]}>
            {p.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'center',
  },
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  text: {
    color: Colors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  textActive: {
    color: '#FFFFFF',
  },
});
