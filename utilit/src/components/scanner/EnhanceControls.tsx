import React from 'react';
import {Pressable, StyleSheet, ScrollView} from 'react-native';
import {Text} from '@/components/ui/Text';
import {useTheme} from '@/theme';
import type {ScanFilter} from '@/types/scanner';

interface Props {
  activeFilter: ScanFilter;
  onFilterChange: (filter: ScanFilter) => void;
}

const FILTERS: {id: ScanFilter; label: string}[] = [
  {id: 'original', label: 'Original'},
  {id: 'enhanced', label: 'Enhanced'},
  {id: 'grayscale', label: 'Grayscale'},
  {id: 'blackAndWhite', label: 'B&W'},
  {id: 'highContrast', label: 'High Contrast'},
];

export function EnhanceControls({activeFilter, onFilterChange}: Props) {
  const {colors} = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}>
      {FILTERS.map(filter => {
        const isActive = filter.id === activeFilter;
        return (
          <Pressable
            key={filter.id}
            onPress={() => onFilterChange(filter.id)}
            style={[
              styles.filterChip,
              {
                backgroundColor: isActive
                  ? colors.accent
                  : colors.surface.secondary,
                borderColor: isActive ? colors.accent : colors.border.default,
              },
            ]}>
            <Text
              variant="caption"
              color={isActive ? '#FFFFFF' : colors.text.primary}>
              {filter.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
});
