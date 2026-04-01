export type FileCategory = 'pdf' | 'audio' | 'image' | 'document' | 'video' | 'archive' | 'unknown';

export interface ManagedFile {
  id: string;
  name: string;
  path: string;
  type: FileCategory;
  mimeType: string;
  size: number;
  createdAt: number;
  modifiedAt: number;
  parentFolder: string;
  thumbnail?: string;
  metadata?: {
    pageCount?: number;
    duration?: number;
    dimensions?: {width: number; height: number};
  };
}

export interface Folder {
  id: string;
  name: string;
  path: string;
  parentFolder: string;
  createdAt: number;
}
