import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { TaskCategory, CATEGORY_LABELS, CATEGORY_COLORS } from '../../stores/types';
import { Colors, spacing, borderRadius } from '../../app/theme';

interface CategoryPickerProps {
  selected: TaskCategory;
  onSelect: (category: TaskCategory) => void;
}

const CATEGORIES: TaskCategory[] = ['work', 'study', 'personal', 'health', 'creative', 'other'];

export default function CategoryPicker({ selected, onSelect }: CategoryPickerProps) {
  return (
    <View style={styles.container}>
      {CATEGORIES.map(cat => (
        <TouchableOpacity
          key={cat}
          onPress={() => onSelect(cat)}
          style={[
            styles.chip,
            selected === cat && { backgroundColor: CATEGORY_COLORS[cat] + '30', borderColor: CATEGORY_COLORS[cat] },
          ]}
          activeOpacity={0.7}
        >
          <View style={[styles.dot, { backgroundColor: CATEGORY_COLORS[cat] }]} />
          <Text style={[styles.label, selected === cat && { color: CATEGORY_COLORS[cat] }]}>
            {CATEGORY_LABELS[cat]}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  label: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
});
