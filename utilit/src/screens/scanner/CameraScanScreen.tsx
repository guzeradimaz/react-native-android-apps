import React, {useRef, useCallback} from 'react';
import {View, StyleSheet, Pressable, Alert} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {Camera, CameraType} from 'react-native-camera-kit';
import {
  ArrowLeft,
  Lightning,
  LightningSlash,
  ImageSquare,
} from 'phosphor-react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {CameraOverlay} from '@/components/scanner/CameraOverlay';
import {PageThumbnailStrip} from '@/components/scanner/PageThumbnailStrip';
import {IconButton} from '@/components/ui/IconButton';
import {Text} from '@/components/ui/Text';
import {useScannerStore} from '@/stores/useScannerStore';
import type {ScanPage} from '@/types/scanner';

export function CameraScanScreen() {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const cameraRef = useRef<any>(null);
  const {pages, addPage, removePage} = useScannerStore();
  const [flashOn, setFlashOn] = React.useState(false);

  const handleCapture = useCallback(async () => {
    try {
      if (cameraRef.current) {
        const image = await cameraRef.current.capture();
        if (image?.uri) {
          const newPage: ScanPage = {
            id: `page_${Date.now()}`,
            originalUri: image.uri,
            filter: 'enhanced',
          };
          addPage(newPage);
        }
      }
    } catch {
      Alert.alert('Error', 'Failed to capture image');
    }
  }, [addPage]);

  const handleDone = useCallback(() => {
    if (pages.length > 0) {
      navigation.navigate('Enhance', {imageUri: pages[0].originalUri});
    }
  }, [pages, navigation]);

  return (
    <View style={styles.container}>
      {/* Camera */}
      <Camera
        ref={cameraRef}
        style={styles.camera}
        cameraType={CameraType.Back}
        flashMode={flashOn ? 'on' : 'off'}
      />

      {/* Overlay */}
      <CameraOverlay />

      {/* Top Bar */}
      <View style={[styles.topBar, {paddingTop: insets.top + 8}]}>
        <IconButton
          icon={<ArrowLeft size={24} color="#FFFFFF" />}
          onPress={() => navigation.goBack()}
          style={styles.topButton}
        />
        <IconButton
          icon={
            flashOn ? (
              <Lightning size={24} color="#FFD700" weight="fill" />
            ) : (
              <LightningSlash size={24} color="#FFFFFF" />
            )
          }
          onPress={() => setFlashOn(!flashOn)}
          style={styles.topButton}
        />
      </View>

      {/* Page strip */}
      {pages.length > 0 && (
        <View style={styles.stripContainer}>
          <PageThumbnailStrip pages={pages} onRemovePage={removePage} />
        </View>
      )}

      {/* Bottom Controls */}
      <View style={[styles.bottomBar, {paddingBottom: insets.bottom + 16}]}>
        <IconButton
          icon={<ImageSquare size={28} color="#FFFFFF" />}
          onPress={() => {}}
          style={styles.sideButton}
        />

        {/* Capture Button */}
        <Pressable
          onPress={handleCapture}
          style={({pressed}) => [
            styles.captureButton,
            {transform: [{scale: pressed ? 0.9 : 1}]},
          ]}>
          <View style={styles.captureInner} />
        </Pressable>

        {/* Done */}
        {pages.length > 0 ? (
          <Pressable onPress={handleDone} style={styles.doneButton}>
            <Text variant="bodyEmphasis" color="#FFFFFF">
              Done
            </Text>
          </Pressable>
        ) : (
          <View style={styles.sideButton} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  camera: {
    ...StyleSheet.absoluteFillObject,
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  topButton: {
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  stripContainer: {
    position: 'absolute',
    top: 100,
    left: 0,
    right: 0,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 24,
    paddingTop: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  captureButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  captureInner: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
  },
  sideButton: {
    width: 48,
    height: 48,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  doneButton: {
    backgroundColor: 'rgba(37,99,235,0.9)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
});
