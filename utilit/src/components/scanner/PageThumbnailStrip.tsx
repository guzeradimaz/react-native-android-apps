import React from 'react';
import {View, FlatList, Image, Pressable, StyleSheet} from 'react-native';
import {X} from 'phosphor-react-native';
import {Text} from '@/components/ui/Text';
import {useTheme} from '@/theme';
import type {ScanPage} from '@/types/scanner';

interface Props {
  pages: ScanPage[];
  onRemovePage?: (pageId: string) => void;
}

export function PageThumbnailStrip({pages, onRemovePage}: Props) {
  const {colors} = useTheme();

  if (pages.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={pages}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({item, index}) => (
          <View style={styles.thumbnailWrapper}>
            <Image
              source={{uri: item.enhancedUri ?? item.croppedUri ?? item.originalUri}}
              style={[
                styles.thumbnail,
                {borderColor: colors.border.default},
              ]}
            />
            <View style={styles.pageNumber}>
              <Text variant="micro" color="#FFFFFF">
                {index + 1}
              </Text>
            </View>
            {onRemovePage && (
              <Pressable
                onPress={() => onRemovePage(item.id)}
                style={styles.removeButton}>
                <X size={10} color="#FFFFFF" weight="bold" />
              </Pressable>
            )}
          </View>
        )}
      />
      <View style={styles.countBadge}>
        <Text variant="caption" color="#FFFFFF">
          {pages.length} {pages.length === 1 ? 'page' : 'pages'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  list: {
    gap: 8,
    flex: 1,
  },
  thumbnailWrapper: {
    position: 'relative',
  },
  thumbnail: {
    width: 44,
    height: 62,
    borderRadius: 4,
    borderWidth: 1,
  },
  pageNumber: {
    position: 'absolute',
    bottom: 2,
    left: 2,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 1,
  },
  removeButton: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: 'rgba(230,57,70,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  countBadge: {
    backgroundColor: 'rgba(37,99,235,0.9)',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginLeft: 8,
  },
});
