import React from 'react';
import {View} from 'react-native';
import {
  FilePdf,
  MusicNote,
  Image as ImageIcon,
  FileText,
  VideoCamera,
  FileZip,
  File,
  FolderSimple,
} from 'phosphor-react-native';
import {useTheme, fileTypeColors} from '@/theme';
import type {FileCategory} from '@/types/files';

interface Props {
  type: FileCategory | 'folder';
  size?: number;
}

export function FileIcon({type, size = 40}: Props) {
  const {isDark} = useTheme();
  const iconSize = size * 0.55;

  const config = getIconConfig(type);
  const tint = isDark ? config.tintDark : config.tintLight;

  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: 10,
        backgroundColor: tint,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      {React.createElement(config.icon, {
        size: iconSize,
        color: config.color,
        weight: 'duotone' as const,
      })}
    </View>
  );
}

function getIconConfig(type: FileCategory | 'folder') {
  switch (type) {
    case 'pdf':
      return {
        icon: FilePdf,
        color: fileTypeColors.pdf.primary,
        tintLight: fileTypeColors.pdf.tintLight,
        tintDark: fileTypeColors.pdf.tintDark,
      };
    case 'audio':
      return {
        icon: MusicNote,
        color: fileTypeColors.audio.primary,
        tintLight: fileTypeColors.audio.tintLight,
        tintDark: fileTypeColors.audio.tintDark,
      };
    case 'image':
      return {
        icon: ImageIcon,
        color: fileTypeColors.image.primary,
        tintLight: fileTypeColors.image.tintLight,
        tintDark: fileTypeColors.image.tintDark,
      };
    case 'document':
      return {
        icon: FileText,
        color: fileTypeColors.document.primary,
        tintLight: fileTypeColors.document.tintLight,
        tintDark: fileTypeColors.document.tintDark,
      };
    case 'video':
      return {
        icon: VideoCamera,
        color: fileTypeColors.video.primary,
        tintLight: fileTypeColors.video.tintLight,
        tintDark: fileTypeColors.video.tintDark,
      };
    case 'archive':
      return {
        icon: FileZip,
        color: fileTypeColors.archive.primary,
        tintLight: fileTypeColors.archive.tintLight,
        tintDark: fileTypeColors.archive.tintDark,
      };
    case 'folder':
      return {
        icon: FolderSimple,
        color: '#2563EB',
        tintLight: '#EBF2FF',
        tintDark: '#0E1F47',
      };
    default:
      return {
        icon: File,
        color: fileTypeColors.unknown.primary,
        tintLight: fileTypeColors.unknown.tintLight,
        tintDark: fileTypeColors.unknown.tintDark,
      };
  }
}
