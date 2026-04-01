import React, {useCallback, useState} from 'react';
import {View, StyleSheet, Alert, Image, Dimensions, ScrollView} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {ArrowLeft} from 'phosphor-react-native';
import {pickDocument, pickImage} from '@/services/documentPicker';
import {Screen} from '@/components/layout/Screen';
import {Text} from '@/components/ui/Text';
import {Button} from '@/components/ui/Button';
import {Card} from '@/components/ui/Card';
import {IconButton} from '@/components/ui/IconButton';
import {FileIcon} from '@/components/files/FileIcon';
import {ProgressBar} from '@/components/ui/ProgressBar';
import {useTheme} from '@/theme';
import {useFileStore} from '@/stores/useFileStore';
import {pdfToImages, imagesToPdf, pdfToText} from '@/services/documentService';
import {ensureAppDirs, getFileInfo} from '@/services/fileSystem';
import {formatFileSize} from '@/utils/formatters';
import {getFileExtension} from '@/utils/fileTypes';
import ReactNativeBlobUtil from 'react-native-blob-util';

type DocConversion = 'pdf-to-images' | 'pdf-to-text' | 'images-to-pdf';

const {width: SW} = Dimensions.get('window');

export function DocumentConverterScreen() {
  const {colors} = useTheme();
  const navigation = useNavigation<any>();
  const {addFile} = useFileStore();

  const [sourceFile, setSourceFile] = useState<{
    uri: string;
    name: string;
    size: number;
  } | null>(null);
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [selectedConversion, setSelectedConversion] =
    useState<DocConversion>('pdf-to-images');
  const [converting, setConverting] = useState(false);
  const [resultPaths, setResultPaths] = useState<string[]>([]);
  const [resultText, setResultText] = useState<string | null>(null);

  const handleSelectFile = useCallback(async () => {
    if (selectedConversion === 'images-to-pdf') {
      const result = await pickImage();
      if (result) {
        // Copy to local first
        const tempDir = `${ReactNativeBlobUtil.fs.dirs.CacheDir}`;
        const localPath = `${tempDir}/img_${Date.now()}_${result.name}`;
        await ReactNativeBlobUtil.fs.cp(result.uri, localPath);
        setSelectedImages(prev => [...prev, localPath]);
      }
    } else {
      const result = await pickDocument(['application/pdf']);
      if (result) {
        setSourceFile({
          uri: result.uri,
          name: result.name,
          size: result.size,
        });
      }
    }
  }, [selectedConversion]);

  const handleConvert = useCallback(async () => {
    setConverting(true);
    setResultPaths([]);
    setResultText(null);

    try {
      await ensureAppDirs();

      if (selectedConversion === 'pdf-to-images' && sourceFile) {
        const result = await pdfToImages(sourceFile.uri);
        setResultPaths(result.paths);

        for (const p of result.paths) {
          const info = await getFileInfo(p);
          if (info) addFile(info);
        }

        Alert.alert(
          'Done',
          `Extracted ${result.pageCount} pages as images`,
        );
      } else if (selectedConversion === 'pdf-to-text' && sourceFile) {
        const baseName = sourceFile.name.replace(/\.pdf$/i, '');
        const result = await pdfToText(sourceFile.uri, baseName);
        setResultText(result.text);

        const info = await getFileInfo(result.path);
        if (info) addFile(info);

        Alert.alert('Done', `Text extracted (${result.pageCount} pages)`);
      } else if (
        selectedConversion === 'images-to-pdf' &&
        selectedImages.length > 0
      ) {
        const outputName = `combined_${Date.now()}`;
        const result = await imagesToPdf(selectedImages, outputName);

        const info = await getFileInfo(result.path);
        if (info) addFile({...info, type: 'pdf', mimeType: 'application/pdf'});

        Alert.alert(
          'Done',
          `Created PDF with ${result.pageCount} pages`,
          [{text: 'OK', onPress: () => navigation.goBack()}],
        );
      }
    } catch (e: any) {
      Alert.alert('Error', e?.message ?? 'Conversion failed');
    } finally {
      setConverting(false);
    }
  }, [selectedConversion, sourceFile, selectedImages, addFile, navigation]);

  const conversions: {id: DocConversion; title: string; desc: string}[] = [
    {
      id: 'pdf-to-images',
      title: 'PDF → Images',
      desc: 'Extract pages as JPG images',
    },
    {
      id: 'pdf-to-text',
      title: 'PDF → Text',
      desc: 'Extract text content from PDF',
    },
    {
      id: 'images-to-pdf',
      title: 'Images → PDF',
      desc: 'Combine images into a PDF file',
    },
  ];

  const canConvert =
    (selectedConversion !== 'images-to-pdf' && sourceFile) ||
    (selectedConversion === 'images-to-pdf' && selectedImages.length > 0);

  return (
    <Screen scroll padding>
      <View style={styles.header}>
        <IconButton
          icon={<ArrowLeft size={24} color={colors.text.primary} />}
          onPress={() => navigation.goBack()}
          size={36}
        />
        <Text variant="title3" style={{marginLeft: 12}}>
          Document Converter
        </Text>
      </View>

      {/* Conversion type */}
      <Text variant="title3" style={{marginTop: 16, marginBottom: 8}}>
        Conversion Type
      </Text>
      {conversions.map(conv => (
        <Card
          key={conv.id}
          onPress={() => {
            setSelectedConversion(conv.id);
            setSourceFile(null);
            setSelectedImages([]);
            setResultPaths([]);
            setResultText(null);
          }}
          style={{
            marginBottom: 8,
            ...(selectedConversion === conv.id
              ? {borderColor: colors.accent, borderWidth: 2}
              : {}),
          }}>
          <Text variant="bodyEmphasis">{conv.title}</Text>
          <Text variant="footnote" color={colors.text.secondary}>
            {conv.desc}
          </Text>
        </Card>
      ))}

      {/* Source file */}
      <Text variant="title3" style={{marginTop: 16, marginBottom: 8}}>
        {selectedConversion === 'images-to-pdf' ? 'Select Images' : 'Select PDF'}
      </Text>

      {selectedConversion === 'images-to-pdf' ? (
        <>
          {selectedImages.length > 0 && (
            <ScrollView horizontal style={{marginBottom: 12}}>
              {selectedImages.map((img, i) => (
                <Image
                  key={i}
                  source={{uri: `file://${img}`}}
                  style={styles.thumbPreview}
                />
              ))}
            </ScrollView>
          )}
          <Button
            title={`Add Image (${selectedImages.length} selected)`}
            variant="secondary"
            onPress={handleSelectFile}
          />
        </>
      ) : (
        <Card>
          {sourceFile ? (
            <View style={styles.fileRow}>
              <FileIcon
                type={getFileExtension(sourceFile.name) === 'pdf' ? 'pdf' : 'document'}
                size={40}
              />
              <View style={{marginLeft: 12, flex: 1}}>
                <Text variant="bodyEmphasis" numberOfLines={1}>
                  {sourceFile.name}
                </Text>
                <Text variant="footnote" color={colors.text.secondary}>
                  {formatFileSize(sourceFile.size)}
                </Text>
              </View>
            </View>
          ) : (
            <Button
              title="Select PDF File"
              variant="secondary"
              onPress={handleSelectFile}
            />
          )}
        </Card>
      )}

      {/* Convert button */}
      {converting ? (
        <View style={{marginTop: 24}}>
          <Text variant="callout" color={colors.text.secondary} align="center">
            Converting...
          </Text>
          <ProgressBar progress={50} />
        </View>
      ) : (
        canConvert && (
          <View style={{marginTop: 24}}>
            <Button title="Convert" onPress={handleConvert} />
          </View>
        )
      )}

      {/* Results */}
      {resultPaths.length > 0 && (
        <View style={{marginTop: 24}}>
          <Text variant="title3" style={{marginBottom: 8}}>
            Result ({resultPaths.length} images)
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {resultPaths.map((p, i) => (
              <Image
                key={i}
                source={{uri: `file://${p}`}}
                style={styles.resultThumb}
              />
            ))}
          </ScrollView>
        </View>
      )}

      {resultText && (
        <View style={{marginTop: 24}}>
          <Text variant="title3" style={{marginBottom: 8}}>
            Extracted Text
          </Text>
          <Card>
            <Text variant="footnote" color={colors.text.secondary}>
              {resultText.substring(0, 500)}
              {resultText.length > 500 ? '...' : ''}
            </Text>
          </Card>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumbPreview: {
    width: 60,
    height: 80,
    borderRadius: 6,
    marginRight: 8,
  },
  resultThumb: {
    width: (SW - 64) / 3,
    height: ((SW - 64) / 3) * 1.4,
    borderRadius: 8,
    marginRight: 8,
  },
});
