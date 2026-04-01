import React, {useCallback, useEffect, useState} from 'react';
import {View, FlatList, Pressable, StyleSheet} from 'react-native';
// audio library
import {MusicNote, Plus, Play} from 'phosphor-react-native';
import {pickAudio} from '@/services/documentPicker';
import ReactNativeBlobUtil from 'react-native-blob-util';
import {Screen} from '@/components/layout/Screen';
import {Text} from '@/components/ui/Text';
import {IconButton} from '@/components/ui/IconButton';
import {FileIcon} from '@/components/files/FileIcon';
import {EmptyState} from '@/components/common/EmptyState';
import {useTheme, fileTypeColors} from '@/theme';
import {useFileStore} from '@/stores/useFileStore';
import {useAudioPlayer} from '@/hooks/useAudioPlayer';
import {listFiles, ensureAppDirs, getAppDir} from '@/services/fileSystem';
import {formatFileSize} from '@/utils/formatters';
import type {ManagedFile} from '@/types/files';

export function AudioLibraryScreen() {
  const {colors} = useTheme();
  const {addFile, addToRecent} = useFileStore();
  const {play, currentTrack, isPlaying} = useAudioPlayer();
  const [audioFiles, setAudioFiles] = useState<ManagedFile[]>([]);

  const loadAudioFiles = useCallback(async () => {
    await ensureAppDirs();
    const baseDir = getAppDir();
    const allFiles = await listFiles(baseDir);
    // Also check Downloads subdir
    const downloadsDir = getAppDir('DOWNLOADS');
    const downloadFiles = await listFiles(downloadsDir);
    const combined = [...allFiles, ...downloadFiles];
    setAudioFiles(combined.filter(f => f.type === 'audio'));
  }, []);

  useEffect(() => {
    loadAudioFiles();
  }, [loadAudioFiles]);

  const handleImport = useCallback(async () => {
    const result = await pickAudio();
    if (result) {
      try {
        const destDir = getAppDir('DOWNLOADS');
        const destPath = `${destDir}/${result.name}`;
        await ReactNativeBlobUtil.fs.cp(result.uri, destPath);
        const stat = await ReactNativeBlobUtil.fs.stat(destPath);
        const newFile: ManagedFile = {
          id: destPath,
          name: result.name,
          path: destPath,
          type: 'audio',
          mimeType: result.type,
          size: Number(stat.size),
          createdAt: Date.now(),
          modifiedAt: Date.now(),
          parentFolder: destDir,
        };
        addFile(newFile);
        addToRecent(newFile);
        loadAudioFiles();
      } catch {
        // copy failed
      }
    }
  }, [addFile, addToRecent, loadAudioFiles]);

  const handlePlay = useCallback(
    (file: ManagedFile) => {
      play({
        id: file.id,
        title: file.name,
        duration: file.metadata?.duration ?? 0,
        filePath: file.path,
      });
      addToRecent(file);
    },
    [play, addToRecent],
  );

  return (
    <Screen padding={false}>
      <View style={[styles.header, {paddingHorizontal: 16}]}>
        <Text variant="title1">Player</Text>
        <IconButton
          icon={<Plus size={20} color={colors.accent} />}
          onPress={handleImport}
          size={36}
        />
      </View>

      {audioFiles.length === 0 ? (
        <EmptyState
          icon={
            <MusicNote
              size={48}
              color={fileTypeColors.audio.primary}
              weight="duotone"
            />
          }
          title="No Audio Files"
          description="Import audio files to play them here. Supports MP3, WAV, AAC, FLAC and more."
          actionLabel="Import Audio"
          onAction={handleImport}
        />
      ) : (
        <FlatList
          data={audioFiles}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
          renderItem={({item}) => {
            const isCurrent = currentTrack?.id === item.id;
            return (
              <Pressable
                onPress={() => handlePlay(item)}
                style={({pressed}) => [
                  styles.trackItem,
                  {
                    backgroundColor: pressed
                      ? colors.surface.secondary
                      : isCurrent
                        ? colors.surface.secondary
                        : 'transparent',
                  },
                ]}>
                <FileIcon type="audio" size={40} />
                <View style={styles.trackInfo}>
                  <Text
                    variant="bodyEmphasis"
                    numberOfLines={1}
                    color={isCurrent ? colors.accent : colors.text.primary}>
                    {item.name}
                  </Text>
                  <Text variant="footnote" color={colors.text.secondary}>
                    {formatFileSize(item.size)}
                  </Text>
                </View>
                {isCurrent && isPlaying ? (
                  <MusicNote
                    size={20}
                    color={colors.accent}
                    weight="fill"
                  />
                ) : (
                  <Play size={20} color={colors.text.tertiary} />
                )}
              </Pressable>
            );
          }}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  list: {
    paddingBottom: 100,
  },
  trackItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  trackInfo: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },
});
