import React, {useEffect, useState, useCallback} from 'react';
import {View, StyleSheet, Alert} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  ArrowLeft,
  ShareNetwork,
  Trash,
  ArrowsClockwise,
} from 'phosphor-react-native';
import {Screen} from '@/components/layout/Screen';
import {Text} from '@/components/ui/Text';
import {Button} from '@/components/ui/Button';
import {IconButton} from '@/components/ui/IconButton';
import {Card} from '@/components/ui/Card';
import {FileIcon} from '@/components/files/FileIcon';
import {useTheme} from '@/theme';
import {useFileStore} from '@/stores/useFileStore';
import {getFileInfo, deleteFile} from '@/services/fileSystem';
import {shareFile} from '@/services/shareService';
import {formatFileSize, formatDate} from '@/utils/formatters';
import type {ManagedFile} from '@/types/files';
import type {FilesStackParamList} from '@/types/navigation';
import type {RouteProp} from '@react-navigation/native';

type FileDetailRoute = RouteProp<FilesStackParamList, 'FileDetail'>;

export function FileDetailScreen() {
  const {colors, spacing} = useTheme();
  const navigation = useNavigation<any>();
  const route = useRoute<FileDetailRoute>();
  const {fileId} = route.params;
  const {removeFile} = useFileStore();

  const [file, setFile] = useState<ManagedFile | null>(null);

  useEffect(() => {
    getFileInfo(fileId).then(setFile);
  }, [fileId]);

  const handleDelete = useCallback(() => {
    if (!file) return;
    Alert.alert('Delete File', `Are you sure you want to delete "${file.name}"?`, [
      {text: 'Cancel', style: 'cancel'},
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteFile(file.path);
          removeFile(file.id);
          navigation.goBack();
        },
      },
    ]);
  }, [file, removeFile, navigation]);

  const handleShare = useCallback(async () => {
    if (!file) return;
    try {
      await shareFile(file.path, file.mimeType);
    } catch {
      // User cancelled
    }
  }, [file]);

  const handleOpen = useCallback(() => {
    if (!file) return;
    if (file.type === 'pdf') {
      navigation.navigate('PDFReader', {
        fileId: file.id,
        filePath: file.path,
      });
    } else if (file.type === 'audio') {
      navigation.navigate('AudioPlayer', {
        fileId: file.id,
        filePath: file.path,
      });
    }
  }, [file, navigation]);

  if (!file) {
    return (
      <Screen>
        <View style={styles.header}>
          <IconButton
            icon={<ArrowLeft size={24} color={colors.text.primary} />}
            onPress={() => navigation.goBack()}
            size={36}
          />
        </View>
        <View style={styles.center}>
          <Text variant="body" color={colors.text.secondary}>
            File not found
          </Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen scroll padding>
      {/* Header */}
      <View style={styles.header}>
        <IconButton
          icon={<ArrowLeft size={24} color={colors.text.primary} />}
          onPress={() => navigation.goBack()}
          size={36}
        />
        <Text variant="title3" style={{marginLeft: 12, flex: 1}} numberOfLines={1}>
          File Details
        </Text>
      </View>

      {/* File Preview Card */}
      <Card style={styles.previewCard}>
        <View style={styles.previewContent}>
          <FileIcon type={file.type} size={64} />
          <Text
            variant="title3"
            align="center"
            numberOfLines={2}
            style={{marginTop: spacing.base}}>
            {file.name}
          </Text>
          <Text
            variant="callout"
            color={colors.text.secondary}
            style={{marginTop: spacing.xs}}>
            {formatFileSize(file.size)}
          </Text>
        </View>
      </Card>

      {/* Metadata */}
      <Card style={{marginTop: spacing.md}}>
        <MetadataRow label="Type" value={file.type.toUpperCase()} colors={colors} />
        <MetadataRow label="Size" value={formatFileSize(file.size)} colors={colors} />
        <MetadataRow
          label="Modified"
          value={formatDate(file.modifiedAt)}
          colors={colors}
        />
        <MetadataRow label="Location" value={file.parentFolder.split('/').pop() ?? '/'} colors={colors} />
        {file.metadata?.pageCount && (
          <MetadataRow
            label="Pages"
            value={String(file.metadata.pageCount)}
            colors={colors}
          />
        )}
      </Card>

      {/* Actions */}
      <View style={{marginTop: spacing.xl}}>
        {(file.type === 'pdf' || file.type === 'audio') && (
          <Button
            title={file.type === 'pdf' ? 'Open in Reader' : 'Play'}
            onPress={handleOpen}
            style={{marginBottom: spacing.md}}
          />
        )}

        <View style={styles.actionRow}>
          <ActionButton
            icon={<ShareNetwork size={20} color={colors.accent} />}
            label="Share"
            onPress={handleShare}
            colors={colors}
          />
          <ActionButton
            icon={<ArrowsClockwise size={20} color={colors.accent} />}
            label="Convert"
            onPress={() => {}}
            colors={colors}
          />
          <ActionButton
            icon={<Trash size={20} color={colors.error} />}
            label="Delete"
            onPress={handleDelete}
            colors={colors}
          />
        </View>
      </View>
    </Screen>
  );
}

function MetadataRow({
  label,
  value,
  colors,
}: {
  label: string;
  value: string;
  colors: any;
}) {
  return (
    <View style={styles.metadataRow}>
      <Text variant="callout" color={colors.text.secondary}>
        {label}
      </Text>
      <Text variant="callout">{value}</Text>
    </View>
  );
}

function ActionButton({
  icon,
  label,
  onPress,
  colors,
}: {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
  colors: any;
}) {
  return (
    <View style={styles.actionButton}>
      <IconButton icon={icon} onPress={onPress} size={48} />
      <Text
        variant="caption"
        color={colors.text.secondary}
        style={{marginTop: 4}}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewCard: {
    marginTop: 8,
  },
  previewContent: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  metadataRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    alignItems: 'center',
  },
});
