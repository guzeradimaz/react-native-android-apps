import React, {useCallback} from 'react';
import {View, Image, StyleSheet, Dimensions} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {ArrowLeft, ArrowCounterClockwise} from 'phosphor-react-native';
import {Screen} from '@/components/layout/Screen';
import {Text} from '@/components/ui/Text';
import {Button} from '@/components/ui/Button';
import {IconButton} from '@/components/ui/IconButton';
import {useTheme} from '@/theme';
import type {ScannerStackParamList} from '@/types/navigation';
import type {RouteProp} from '@react-navigation/native';

type CropRoute = RouteProp<ScannerStackParamList, 'Crop'>;

const {width: SCREEN_WIDTH} = Dimensions.get('window');
const IMAGE_WIDTH = SCREEN_WIDTH - 32;
const IMAGE_HEIGHT = IMAGE_WIDTH * 1.414;

export function CropScreen() {
  const {colors} = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<CropRoute>();
  const {imageUri} = route.params;

  const handleConfirm = useCallback(() => {
    // In v1, skip actual cropping — pass image directly to enhance
    navigation.navigate('Enhance', {imageUri});
  }, [imageUri, navigation]);

  return (
    <Screen padding>
      <View style={styles.header}>
        <IconButton
          icon={<ArrowLeft size={24} color={colors.text.primary} />}
          onPress={() => navigation.goBack()}
          size={36}
        />
        <Text variant="title3" style={{marginLeft: 12, flex: 1}}>
          Crop Document
        </Text>
        <IconButton
          icon={<ArrowCounterClockwise size={20} color={colors.accent} />}
          onPress={() => {}}
          size={36}
        />
      </View>

      <View style={styles.imageContainer}>
        <Image
          source={{uri: imageUri}}
          style={[
            styles.image,
            {borderColor: colors.border.default},
          ]}
          resizeMode="contain"
        />
        {/* Corner handles */}
        <View style={[styles.handle, styles.handleTL]} />
        <View style={[styles.handle, styles.handleTR]} />
        <View style={[styles.handle, styles.handleBL]} />
        <View style={[styles.handle, styles.handleBR]} />
      </View>

      <Text
        variant="callout"
        color={colors.text.secondary}
        align="center"
        style={{marginTop: 16}}>
        Drag corners to crop the document
      </Text>

      <View style={styles.actions}>
        <Button title="Confirm Crop" onPress={handleConfirm} />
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
    marginTop: 16,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
    borderWidth: 1,
  },
  handle: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#2563EB',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  handleTL: {top: -10, left: -10},
  handleTR: {top: -10, right: -10},
  handleBL: {bottom: -10, left: -10},
  handleBR: {bottom: -10, right: -10},
  actions: {
    marginTop: 24,
  },
});
