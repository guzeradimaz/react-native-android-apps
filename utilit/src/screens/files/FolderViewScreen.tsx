import React, {useEffect, useState, useCallback} from 'react';
import {
  View,
  FlatList,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {ArrowLeft, Folder} from 'phosphor-react-native';
import {Screen} from '@/components/layout/Screen';
import {Text} from '@/components/ui/Text';
import {IconButton} from '@/components/ui/IconButton';
import {FileListItem} from '@/components/files/FileListItem';
import {FileIcon} from '@/components/files/FileIcon';
import {EmptyState} from '@/components/common/EmptyState';
import {useTheme} from '@/theme';
import {useFileStore} from '@/stores/useFileStore';
import {listFiles, listDirs} from '@/services/fileSystem';
import type {ManagedFile} from '@/types/files';
import type {FilesStackParamList} from '@/types/navigation';
import type {RouteProp} from '@react-navigation/native';

type FolderViewRoute = RouteProp<FilesStackParamList, 'FolderView'>;

export function FolderViewScreen() {
  const {colors} = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<FolderViewRoute>();
  const {folderId, folderName} = route.params;
  const {addToRecent} = useFileStore();

  const [files, setFiles] = useState<ManagedFile[]>([]);
  const [dirs, setDirs] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadContent = useCallback(async () => {
    try {
      const [fileList, dirList] = await Promise.all([
        listFiles(folderId),
        listDirs(folderId),
      ]);
      setFiles(fileList);
      setDirs(dirList);
    } catch (err) {
      console.warn('Failed to load folder:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [folderId]);

  useEffect(() => {
    loadContent();
  }, [loadContent]);

  const handleFilePress = useCallback(
    (file: ManagedFile) => {
      addToRecent(file);
      navigation.navigate('FileDetail', {fileId: file.id});
    },
    [addToRecent, navigation],
  );

  const handleDirPress = useCallback(
    (dirName: string) => {
      navigation.push('FolderView', {
        folderId: `${folderId}/${dirName}`,
        folderName: dirName,
      });
    },
    [folderId, navigation],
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
      <View style={[styles.header, {paddingHorizontal: 16}]}>
        <IconButton
          icon={<ArrowLeft size={24} color={colors.text.primary} />}
          onPress={() => navigation.goBack()}
          size={36}
        />
        <Text variant="title3" style={{marginLeft: 12, flex: 1}}>
          {folderName}
        </Text>
      </View>

      {isEmpty ? (
        <EmptyState
          icon={
            <Folder size={48} color={colors.accent} weight="duotone" />
          }
          title="Empty Folder"
          description="This folder doesn't contain any files yet."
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
              onRefresh={() => {
                setRefreshing(true);
                loadContent();
              }}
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
                  <Text variant="bodyEmphasis" style={{marginLeft: 12}}>
                    {item.name}
                  </Text>
                </Pressable>
              );
            }

            return (
              <FileListItem
                file={item.file!}
                onPress={() => handleFilePress(item.file!)}
              />
            );
          }}
          contentContainerStyle={styles.listContent}
        />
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
  listContent: {
    paddingBottom: 100,
  },
});
