import React, {useCallback, useState} from 'react';
import {
  View,
  Image,
  FlatList,
  StyleSheet,
  Dimensions,
  TextInput,
  Alert,
} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {ArrowLeft, Trash} from 'phosphor-react-native';
import {Screen} from '@/components/layout/Screen';
import {Text} from '@/components/ui/Text';
import {Button} from '@/components/ui/Button';
import {IconButton} from '@/components/ui/IconButton';
import {useTheme} from '@/theme';
import {useScannerStore} from '@/stores/useScannerStore';
import {useFileStore} from '@/stores/useFileStore';
import {createPdfFromImages} from '@/services/pdfService';
import {ensureAppDirs, getFileInfo} from '@/services/fileSystem';
import type {ScannerStackParamList} from '@/types/navigation';
import type {RouteProp} from '@react-navigation/native';

type PreviewRoute = RouteProp<ScannerStackParamList, 'ScanPreview'>;

const {width: SCREEN_WIDTH} = Dimensions.get('window');
const THUMB_WIDTH = (SCREEN_WIDTH - 48 - 12) / 2;
const THUMB_HEIGHT = THUMB_WIDTH * 1.414;

export function ScanPreviewScreen() {
  const {colors} = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<PreviewRoute>();
  const {pages: pageUris} = route.params;

  const {clearSession} = useScannerStore();
  const {addFile, addToRecent} = useFileStore();

  const [localPages, setLocalPages] = useState(pageUris);
  const [fileName, setFileName] = useState(
    `Scan_${new Date().toISOString().slice(0, 10)}`,
  );
  const [saving, setSaving] = useState(false);

  const handleRemovePage = useCallback(
    (index: number) => {
      setLocalPages(prev => prev.filter((_, i) => i !== index));
    },
    [],
  );

  const handleSave = useCallback(async () => {
    if (localPages.length === 0) {
      Alert.alert('Error', 'No pages to save');
      return;
    }

    setSaving(true);
    try {
      await ensureAppDirs();
      const scanPath = await createPdfFromImages(localPages, fileName);

      const fileInfo = await getFileInfo(`${scanPath}/page_001.jpg`);
      if (fileInfo) {
        const scanFile = {
          ...fileInfo,
          id: scanPath,
          name: fileName,
          path: scanPath,
          type: 'pdf' as const,
          mimeType: 'application/pdf',
          metadata: {pageCount: localPages.length},
        };
        addFile(scanFile);
        addToRecent(scanFile);
      }

      clearSession();
      Alert.alert('Saved!', `"${fileName}" saved with ${localPages.length} pages`, [
        {
          text: 'OK',
          onPress: () => navigation.popToTop(),
        },
      ]);
    } catch {
      Alert.alert('Error', 'Failed to save scan');
    } finally {
      setSaving(false);
    }
  }, [localPages, fileName, clearSession, addFile, addToRecent, navigation]);

  return (
    <Screen padding>
      <View style={styles.header}>
        <IconButton
          icon={<ArrowLeft size={24} color={colors.text.primary} />}
          onPress={() => navigation.goBack()}
          size={36}
        />
        <Text variant="title3" style={{marginLeft: 12, flex: 1}}>
          Preview ({localPages.length} pages)
        </Text>
      </View>

      {/* File name input */}
      <TextInput
        value={fileName}
        onChangeText={setFileName}
        style={[
          styles.nameInput,
          {
            backgroundColor: colors.surface.secondary,
            color: colors.text.primary,
            borderColor: colors.border.default,
          },
        ]}
        placeholder="Document name"
        placeholderTextColor={colors.text.tertiary}
      />

      {/* Pages grid */}
      <FlatList
        data={localPages}
        numColumns={2}
        keyExtractor={(_, index) => `page-${index}`}
        contentContainerStyle={styles.gridContent}
        columnWrapperStyle={styles.gridRow}
        renderItem={({item, index}) => (
          <View style={styles.pageCard}>
            <Image
              source={{uri: item}}
              style={[
                styles.pageImage,
                {borderColor: colors.border.default},
              ]}
              resizeMode="cover"
            />
            <View style={styles.pageActions}>
              <Text variant="caption" color={colors.text.secondary}>
                Page {index + 1}
              </Text>
              <IconButton
                icon={<Trash size={16} color={colors.error} />}
                onPress={() => handleRemovePage(index)}
                size={28}
              />
            </View>
          </View>
        )}
      />

      {/* Save button */}
      <View style={styles.saveContainer}>
        <Button
          title={saving ? 'Saving...' : 'Save Document'}
          onPress={handleSave}
          loading={saving}
          disabled={localPages.length === 0}
        />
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
  nameInput: {
    height: 48,
    borderRadius: 10,
    paddingHorizontal: 16,
    fontSize: 15,
    borderWidth: 1,
    marginBottom: 16,
  },
  gridContent: {
    paddingBottom: 80,
  },
  gridRow: {
    gap: 12,
  },
  pageCard: {
    width: THUMB_WIDTH,
    marginBottom: 12,
  },
  pageImage: {
    width: THUMB_WIDTH,
    height: THUMB_HEIGHT,
    borderRadius: 8,
    borderWidth: 1,
  },
  pageActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
    paddingHorizontal: 4,
  },
  saveContainer: {
    paddingTop: 12,
    paddingBottom: 8,
  },
});
