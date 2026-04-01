import React, {useCallback, useState} from 'react';
import {View, Image, StyleSheet, Dimensions} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {ArrowLeft, ArrowClockwise, ArrowCounterClockwise} from 'phosphor-react-native';
import {Screen} from '@/components/layout/Screen';
import {Text} from '@/components/ui/Text';
import {Button} from '@/components/ui/Button';
import {IconButton} from '@/components/ui/IconButton';
import {EnhanceControls} from '@/components/scanner/EnhanceControls';
import {useTheme} from '@/theme';
import {useScannerStore} from '@/stores/useScannerStore';
import type {ScanFilter} from '@/types/scanner';
import type {ScannerStackParamList} from '@/types/navigation';
import type {RouteProp} from '@react-navigation/native';

type EnhanceRoute = RouteProp<ScannerStackParamList, 'Enhance'>;

const {width: SCREEN_WIDTH} = Dimensions.get('window');
const IMAGE_WIDTH = SCREEN_WIDTH - 32;
const IMAGE_HEIGHT = IMAGE_WIDTH * 1.2;

export function EnhanceScreen() {
  const {colors} = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<EnhanceRoute>();
  const {imageUri} = route.params;
  const {pages, currentFilter, setFilter} = useScannerStore();
  const [rotation, setRotation] = useState(0);

  const handleFilterChange = useCallback(
    (filter: ScanFilter) => {
      setFilter(filter);
    },
    [setFilter],
  );

  const handleConfirm = useCallback(() => {
    const pageUris = pages.map(
      p => p.enhancedUri ?? p.croppedUri ?? p.originalUri,
    );
    if (pageUris.length === 0) {
      pageUris.push(imageUri);
    }
    navigation.navigate('ScanPreview', {pages: pageUris});
  }, [pages, imageUri, navigation]);

  const rotateLeft = useCallback(() => {
    setRotation(r => (r - 90) % 360);
  }, []);

  const rotateRight = useCallback(() => {
    setRotation(r => (r + 90) % 360);
  }, []);

  return (
    <Screen>
      <View style={[styles.header, {paddingHorizontal: 16}]}>
        <IconButton
          icon={<ArrowLeft size={24} color={colors.text.primary} />}
          onPress={() => navigation.goBack()}
          size={36}
        />
        <Text variant="title3" style={{marginLeft: 12, flex: 1}}>
          Enhance
        </Text>
      </View>

      <View style={styles.imageContainer}>
        <Image
          source={{uri: imageUri}}
          style={[
            styles.image,
            {
              transform: [{rotate: `${rotation}deg`}],
              borderColor: colors.border.default,
            },
          ]}
          resizeMode="contain"
        />
      </View>

      {/* Rotation controls */}
      <View style={styles.rotateRow}>
        <IconButton
          icon={<ArrowCounterClockwise size={20} color={colors.text.primary} />}
          onPress={rotateLeft}
          size={40}
        />
        <Text variant="footnote" color={colors.text.secondary}>
          {rotation}°
        </Text>
        <IconButton
          icon={<ArrowClockwise size={20} color={colors.text.primary} />}
          onPress={rotateRight}
          size={40}
        />
      </View>

      {/* Filter strip */}
      <EnhanceControls
        activeFilter={currentFilter}
        onFilterChange={handleFilterChange}
      />

      <View style={{paddingHorizontal: 16, marginTop: 16}}>
        <Button title="Continue" onPress={handleConfirm} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  imageContainer: {
    alignSelf: 'center',
    width: IMAGE_WIDTH,
    height: IMAGE_HEIGHT,
    marginTop: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
    borderWidth: 1,
  },
  rotateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
    paddingVertical: 12,
  },
});
