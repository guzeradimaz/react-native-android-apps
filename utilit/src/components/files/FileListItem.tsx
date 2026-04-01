import React from 'react';
import {View, Pressable, StyleSheet} from 'react-native';
import {DotsThree, Star} from 'phosphor-react-native';
import {Text} from '@/components/ui/Text';
import {FileIcon} from './FileIcon';
import {useTheme} from '@/theme';
import {formatFileSize, formatDate} from '@/utils/formatters';
import type {ManagedFile} from '@/types/files';

interface Props {
  file: ManagedFile;
  isFavorite?: boolean;
  onPress: () => void;
  onLongPress?: () => void;
  onMorePress?: () => void;
}

export function FileListItem({
  file,
  isFavorite,
  onPress,
  onLongPress,
  onMorePress,
}: Props) {
  const {colors} = useTheme();

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={({pressed}) => [
        styles.container,
        {
          backgroundColor: pressed
            ? colors.surface.secondary
            : 'transparent',
        },
      ]}>
      <FileIcon type={file.type} size={40} />
      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text variant="bodyEmphasis" numberOfLines={1} style={{flex: 1}}>
            {file.name}
          </Text>
          {isFavorite && (
            <Star
              size={14}
              color={colors.warning}
              weight="fill"
              style={{marginLeft: 4}}
            />
          )}
        </View>
        <Text variant="footnote" color={colors.text.secondary} numberOfLines={1}>
          {formatFileSize(file.size)} · {formatDate(file.modifiedAt)}
        </Text>
      </View>
      {onMorePress && (
        <Pressable onPress={onMorePress} style={styles.moreButton}>
          <DotsThree size={20} color={colors.text.tertiary} weight="bold" />
        </Pressable>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 64,
  },
  info: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  moreButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
