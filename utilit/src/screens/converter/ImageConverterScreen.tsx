import React, {useCallback, useState} from 'react';
import {View, Image, StyleSheet, Alert, Dimensions} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {ArrowLeft} from 'phosphor-react-native';
import {pickImage} from '@/services/documentPicker';
import {Screen} from '@/components/layout/Screen';
import {Text} from '@/components/ui/Text';
import {Button} from '@/components/ui/Button';
import {Card} from '@/components/ui/Card';
import {IconButton} from '@/components/ui/IconButton';
import {FileIcon} from '@/components/files/FileIcon';
import {useTheme} from '@/theme';
import {useConverterStore} from '@/stores/useConverterStore';
import {useFileStore} from '@/stores/useFileStore';
import {convertImage, ImageOutputFormat} from '@/services/imageService';
import {ensureAppDirs, getFileInfo} from '@/services/fileSystem';
import {formatFileSize} from '@/utils/formatters';
import {getFileExtension} from '@/utils/fileTypes';

const FORMATS: ImageOutputFormat[] = ['jpg', 'png'];
const QUALITY_OPTIONS = [50, 70, 80, 90, 100];
const {width: SCREEN_WIDTH} = Dimensions.get('window');

export function ImageConverterScreen() {
  const {colors} = useTheme();
  const navigation = useNavigation<any>();
  const {startJob, completeJob, failJob} = useConverterStore();
  const {addFile} = useFileStore();

  const [sourceFile, setSourceFile] = useState<{
    uri: string;
    name: string;
    size: number;
  } | null>(null);
  const [targetFormat, setTargetFormat] = useState<ImageOutputFormat>('jpg');
  const [quality, setQuality] = useState(80);
  const [converting, setConverting] = useState(false);

  const handleSelectFile = useCallback(async () => {
    const result = await pickImage();
    if (result) {
      setSourceFile({
        uri: result.uri,
        name: result.name,
        size: result.size,
      });
    }
  }, []);

  const handleConvert = useCallback(async () => {
    if (!sourceFile) return;

    setConverting(true);
    const jobId = `job_${Date.now()}`;
    startJob({
      id: jobId,
      sourceFilePath: sourceFile.uri,
      sourceFileName: sourceFile.name,
      targetFormat,
      options: {quality},
      status: 'processing',
      progress: 0,
      createdAt: Date.now(),
    });

    try {
      await ensureAppDirs();
      const outputPath = await convertImage(sourceFile.uri, targetFormat, {
        quality,
      });
      completeJob(jobId, outputPath);

      const fileInfo = await getFileInfo(outputPath);
      if (fileInfo) {
        addFile(fileInfo);
      }

      Alert.alert('Success', 'Image converted successfully!', [
        {text: 'OK', onPress: () => navigation.goBack()},
      ]);
    } catch {
      failJob(jobId, 'Conversion failed');
      Alert.alert('Error', 'Image conversion failed.');
    } finally {
      setConverting(false);
    }
  }, [sourceFile, targetFormat, quality, startJob, completeJob, failJob, addFile, navigation]);

  return (
    <Screen scroll padding>
      <View style={styles.header}>
        <IconButton
          icon={<ArrowLeft size={24} color={colors.text.primary} />}
          onPress={() => navigation.goBack()}
          size={36}
        />
        <Text variant="title3" style={{marginLeft: 12}}>
          Image Converter
        </Text>
      </View>

      {/* Source */}
      <Card style={{marginTop: 16}}>
        {sourceFile ? (
          <>
            <View style={styles.fileRow}>
              <FileIcon type="image" size={40} />
              <View style={{marginLeft: 12, flex: 1}}>
                <Text variant="bodyEmphasis" numberOfLines={1}>
                  {sourceFile.name}
                </Text>
                <Text variant="footnote" color={colors.text.secondary}>
                  {getFileExtension(sourceFile.name).toUpperCase()} ·{' '}
                  {formatFileSize(sourceFile.size)}
                </Text>
              </View>
            </View>
            <Image
              source={{uri: sourceFile.uri}}
              style={styles.preview}
              resizeMode="contain"
            />
          </>
        ) : (
          <Button
            title="Select Image"
            variant="secondary"
            onPress={handleSelectFile}
          />
        )}
      </Card>

      {sourceFile && (
        <>
          <Text variant="title3" style={{marginTop: 24, marginBottom: 8}}>
            Output Format
          </Text>
          <View style={styles.chipRow}>
            {FORMATS.map(fmt => (
              <Button
                key={fmt}
                title={fmt.toUpperCase()}
                variant={targetFormat === fmt ? 'primary' : 'secondary'}
                onPress={() => setTargetFormat(fmt)}
                fullWidth={false}
                style={styles.chip}
              />
            ))}
          </View>

          <Text variant="title3" style={{marginTop: 24, marginBottom: 8}}>
            Quality
          </Text>
          <View style={styles.chipRow}>
            {QUALITY_OPTIONS.map(q => (
              <Button
                key={q}
                title={`${q}%`}
                variant={quality === q ? 'primary' : 'secondary'}
                onPress={() => setQuality(q)}
                fullWidth={false}
                style={styles.chip}
              />
            ))}
          </View>

          <View style={{marginTop: 32}}>
            <Button
              title={converting ? 'Converting...' : `Convert to ${targetFormat.toUpperCase()}`}
              onPress={handleConvert}
              loading={converting}
              disabled={converting}
            />
          </View>
        </>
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
    marginBottom: 12,
  },
  preview: {
    width: SCREEN_WIDTH - 64,
    height: 200,
    borderRadius: 8,
    alignSelf: 'center',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    height: 36,
    paddingHorizontal: 16,
    marginRight: 8,
    marginBottom: 8,
  },
});
