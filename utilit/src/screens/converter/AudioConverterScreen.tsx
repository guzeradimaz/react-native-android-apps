import React, {useCallback, useState} from 'react';
import {View, StyleSheet, Alert} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {ArrowLeft} from 'phosphor-react-native';
import {pickAudio} from '@/services/documentPicker';
import {Screen} from '@/components/layout/Screen';
import {Text} from '@/components/ui/Text';
import {Button} from '@/components/ui/Button';
import {Card} from '@/components/ui/Card';
import {IconButton} from '@/components/ui/IconButton';
import {FileIcon} from '@/components/files/FileIcon';
import {useTheme} from '@/theme';
import {formatFileSize} from '@/utils/formatters';
import {getFileExtension} from '@/utils/fileTypes';

export function AudioConverterScreen() {
  const {colors} = useTheme();
  const navigation = useNavigation<any>();

  const [sourceFile, setSourceFile] = useState<{
    uri: string;
    name: string;
    size: number;
  } | null>(null);

  const handleSelectFile = useCallback(async () => {
    const result = await pickAudio();
    if (result) {
      setSourceFile({
        uri: result.uri,
        name: result.name,
        size: result.size,
      });
    }
  }, []);

  const handleConvert = useCallback(() => {
    Alert.alert(
      'Audio Conversion',
      'Full audio format conversion (MP3, WAV, AAC, FLAC) requires FFmpeg integration which is being prepared for the next update.\n\nCurrently supported:\n• PDF ↔ Images\n• Images → PDF\n• PDF → Text\n• Image format conversion',
      [{text: 'OK'}],
    );
  }, []);

  const sourceExt = sourceFile
    ? getFileExtension(sourceFile.name).toUpperCase()
    : '';

  return (
    <Screen scroll padding>
      <View style={styles.header}>
        <IconButton
          icon={<ArrowLeft size={24} color={colors.text.primary} />}
          onPress={() => navigation.goBack()}
          size={36}
        />
        <Text variant="title3" style={{marginLeft: 12}}>
          Audio Converter
        </Text>
      </View>

      <Card style={{marginTop: 16}}>
        {sourceFile ? (
          <View style={styles.fileRow}>
            <FileIcon type="audio" size={40} />
            <View style={{marginLeft: 12, flex: 1}}>
              <Text variant="bodyEmphasis" numberOfLines={1}>
                {sourceFile.name}
              </Text>
              <Text variant="footnote" color={colors.text.secondary}>
                {sourceExt} · {formatFileSize(sourceFile.size)}
              </Text>
            </View>
          </View>
        ) : (
          <Button
            title="Select Audio File"
            variant="secondary"
            onPress={handleSelectFile}
          />
        )}
      </Card>

      <View style={[styles.infoCard, {backgroundColor: colors.surface.secondary}]}>
        <Text variant="callout" color={colors.text.secondary}>
          Audio format conversion (MP3 ↔ WAV ↔ AAC ↔ FLAC) requires native
          FFmpeg integration. This feature is being finalized and will be
          available in the next update.
        </Text>
      </View>

      {sourceFile && (
        <View style={{marginTop: 24}}>
          <Button title="Convert" onPress={handleConvert} />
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
  infoCard: {
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
  },
});
