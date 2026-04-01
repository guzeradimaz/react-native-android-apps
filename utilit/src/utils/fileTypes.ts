import type {FileCategory} from '@/types/files';

const MIME_MAP: Record<string, FileCategory> = {
  'application/pdf': 'pdf',
  'audio/mpeg': 'audio',
  'audio/mp3': 'audio',
  'audio/wav': 'audio',
  'audio/x-wav': 'audio',
  'audio/aac': 'audio',
  'audio/flac': 'audio',
  'audio/ogg': 'audio',
  'image/jpeg': 'image',
  'image/png': 'image',
  'image/webp': 'image',
  'image/heic': 'image',
  'image/gif': 'image',
  'text/plain': 'document',
  'application/msword': 'document',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
    'document',
  'video/mp4': 'video',
  'video/avi': 'video',
  'video/mkv': 'video',
  'application/zip': 'archive',
  'application/x-rar-compressed': 'archive',
};

const EXT_MAP: Record<string, FileCategory> = {
  pdf: 'pdf',
  mp3: 'audio',
  wav: 'audio',
  aac: 'audio',
  flac: 'audio',
  ogg: 'audio',
  jpg: 'image',
  jpeg: 'image',
  png: 'image',
  webp: 'image',
  heic: 'image',
  gif: 'image',
  txt: 'document',
  doc: 'document',
  docx: 'document',
  mp4: 'video',
  avi: 'video',
  mkv: 'video',
  zip: 'archive',
  rar: 'archive',
};

export function getFileCategory(nameOrMime: string): FileCategory {
  if (nameOrMime.includes('/')) {
    return MIME_MAP[nameOrMime] ?? 'unknown';
  }
  const ext = nameOrMime.split('.').pop()?.toLowerCase() ?? '';
  return EXT_MAP[ext] ?? 'unknown';
}

export function getFileExtension(filename: string): string {
  return filename.split('.').pop()?.toLowerCase() ?? '';
}
