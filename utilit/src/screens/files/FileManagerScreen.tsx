import React, {useEffect, useState, useCallback} from 'react';
import {
  View,
  FlatList,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {
  Folder,
  MagnifyingGlass,
  Plus,
  ListBullets,
  SquaresFour,
} from 'phosphor-react-native';
import {pickDocument} from '@/services/documentPicker';
import ReactNativeBlobUtil from 'react-native-blob-util';
import {getFileCategory} from '@/utils/fileTypes';
import {Screen} from '@/components/layout/Screen';
import {Text} from '@/components/ui/Text';
import {IconButton} from '@/components/ui/IconButton';
import {FileListItem} from '@/components/files/FileListItem';
import {FileGridItem} from '@/components/files/FileGridItem';
import {FileIcon} from '@/components/files/FileIcon';
import {EmptyState} from '@/components/common/EmptyState';
import {useTheme} from '@/theme';
import {useFileStore} from '@/stores/useFileStore';
import {useSettingsStore} from '@/stores/useSettingsStore';
import {listFiles, listDirs, ensureAppDirs, getAppDir} from '@/services/fileSystem';
// formatters used in components
import type {ManagedFile} from '@/types/files';

export function FileManagerScreen() {
  const theme = useTheme();
  const colors = theme.colors;
  const navigation = useNavigation<any>();
  const {files, setFiles, addFile, addToRecent} = useFileStore();
  const {fileViewMode, setFileViewMode} = useSettingsStore();
  const [dirs, setDirs] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadFiles = useCallback(async () => {
    try {
      await ensureAppDirs();
      const baseDir = getAppDir();
      const [fileList, dirList] = await Promise.all([
        listFiles(baseDir),
        listDirs(baseDir),
      ]);
      setFiles(fileList);
      setDirs(dirList);
    } catch (err) {
      console.warn('Failed to load files:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [setFiles]);

  useEffect(() => {
    loadFiles();
  }, [loadFiles]);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    loadFiles();
  }, [loadFiles]);

  const handleImport = useCallback(async () => {
    const result = await pickDocument();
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
          type: getFileCategory(result.name),
          mimeType: result.type,
          size: Number(stat.size),
          createdAt: Date.now(),
          modifiedAt: Date.now(),
          parentFolder: destDir,
        };
        addFile(newFile);
        addToRecent(newFile);
        loadFiles();
      } catch {
        // copy failed
      }
    }
  }, [addFile, addToRecent, loadFiles]);

  const handleFilePress = useCallback(
    (file: ManagedFile) => {
      navigation.navigate('FileDetail', {fileId: file.id});
    },
    [navigation],
  );

  const handleDirPress = useCallback(
    (dirName: string) => {
      const baseDir = getAppDir();
      navigation.navigate('FolderView', {
        folderId: `${baseDir}/${dirName}`,
        folderName: dirName,
      });
    },
    [navigation],
  );

  if (loading) {
    return (
      <Screen>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.accent} />
        </View>
      </Screen>
    );
  }

  const isEmpty = files.length === 0 && dirs.length === 0;

  return (
    <Screen padding={false}>
      {/* Header */}
      <View style={[styles.header, {paddingHorizontal: 16}]}>
        <Text variant="title1">Files</Text>
        <View style={styles.headerActions}>
          <IconButton
            icon={
              fileViewMode === 'list' ? (
                <SquaresFour size={20} color={colors.text.secondary} />
              ) : (
                <ListBullets size={20} color={colors.text.secondary} />
              )
            }
            onPress={() =>
              setFileViewMode(fileViewMode === 'list' ? 'grid' : 'list')
            }
            size={36}
          />
          <IconButton
            icon={<Plus size={20} color={colors.accent} />}
            onPress={handleImport}
            size={36}
            style={{marginLeft: 8}}
          />
        </View>
      </View>

      {/* Search Bar */}
      <Pressable
        style={[
          styles.searchBar,
          {
            backgroundColor: colors.surface.secondary,
            borderRadius: 10,
            marginHorizontal: 16,
          },
        ]}
        onPress={() => {}}>
        <MagnifyingGlass size={20} color={colors.text.tertiary} />
        <Text
          variant="body"
          color={colors.text.tertiary}
          style={{marginLeft: 8}}>
          Search files...
        </Text>
      </Pressable>

      {isEmpty ? (
        <EmptyState
          icon={
            <Folder size={48} color={colors.accent} weight="duotone" />
          }
          title="No Files Yet"
          description="Import files or scan documents to see them here."
          actionLabel="Import File"
          onAction={handleImport}
        />
      ) : (
        <FlatList
          data={[
            ...dirs.map(d => ({type: 'dir' as const, name: d})),
            ...files.map(f => ({type: 'file' as const, file: f})),
          ]}
          keyExtractor={item =>
            item.type === 'dir' ? `dir-${item.name}` : `file-${item.file!.id}`
          }
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              colors={[colors.accent]}
            />
          }
          renderItem={({item}) => {
            if (item.type === 'dir') {
              return (
                <Pressable
                  onPress={() => handleDirPress(item.name)}
                  style={({pressed}) => [
                    styles.dirItem,
                    {
                      backgroundColor: pressed
                        ? colors.surface.secondary
                        : 'transparent',
                    },
                  ]}>
                  <FileIcon type="folder" size={40} />
                  <View style={styles.dirInfo}>
                    <Text variant="bodyEmphasis">{item.name}</Text>
                    <Text variant="footnote" color={colors.text.secondary}>
                      Folder
                    </Text>
                  </View>
                </Pressable>
              );
            }

            if (fileViewMode === 'list') {
              return (
                <FileListItem
                  file={item.file!}
                  onPress={() => handleFilePress(item.file!)}
                />
              );
            }

            return (
              <FileGridItem
                file={item.file!}
                onPress={() => handleFilePress(item.file!)}
              />
            );
          }}
          contentContainerStyle={
            fileViewMode === 'grid'
              ? styles.gridContent
              : styles.listContent
          }
          numColumns={fileViewMode === 'grid' ? 3 : 1}
          key={fileViewMode}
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
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dirItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 64,
  },
  dirInfo: {
    marginLeft: 12,
    flex: 1,
  },
  listContent: {
    paddingBottom: 100,
  },
  gridContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
});
