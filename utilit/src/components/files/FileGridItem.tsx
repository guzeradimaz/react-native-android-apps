import React from 'react';
import {Pressable, StyleSheet, Dimensions} from 'react-native';
import {Text} from '@/components/ui/Text';
import {FileIcon} from './FileIcon';
import {useTheme} from '@/theme';
import type {ManagedFile} from '@/types/files';

const GRID_GAP = 12;
const SCREEN_PADDING = 32;
const COLUMNS = 3;
const ITEM_WIDTH =
  (Dimensions.get('window').width - SCREEN_PADDING - GRID_GAP * (COLUMNS - 1)) /
  COLUMNS;

interface Props {
  file: ManagedFile;
  onPress: () => void;
  onLongPress?: () => void;
}

export function FileGridItem({file, onPress, onLongPress}: Props) {
  const {colors} = useTheme();

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={({pressed}) => [
        styles.container,
        {
          width: ITEM_WIDTH,
          backgroundColor: pressed
            ? colors.surface.secondary
            : colors.surface.primary,
          borderRadius: 14,
        },
      ]}>
      <FileIcon type={file.type} size={40} />
      <Text
        variant="caption"
        numberOfLines={2}
        align="center"
        style={styles.name}>
        {file.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 8,
    marginBottom: GRID_GAP,
  },
  name: {
    marginTop: 8,
  },
});
