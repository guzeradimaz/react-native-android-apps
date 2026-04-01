import ReactNativeBlobUtil from 'react-native-blob-util';
import {getFileCategory, getFileExtension} from '@/utils/fileTypes';
import {APP_DIRS} from '@/utils/constants';
import type {ManagedFile} from '@/types/files';

const {fs} = ReactNativeBlobUtil;

function getBaseDir(): string {
  return fs.dirs.DocumentDir;
}

export async function ensureAppDirs(): Promise<void> {
  const base = getBaseDir();
  for (const dir of Object.values(APP_DIRS)) {
    const path = `${base}/${dir}`;
    const exists = await fs.isDir(path);
    if (!exists) {
      await fs.mkdir(path);
    }
  }
}

export async function listFiles(dirPath?: string): Promise<ManagedFile[]> {
  const targetDir = dirPath ?? getBaseDir();
  const exists = await fs.isDir(targetDir);
  if (!exists) {
    return [];
  }

  const items = await fs.ls(targetDir);
  const files: ManagedFile[] = [];

  for (const name of items) {
    const fullPath = `${targetDir}/${name}`;
    const isDir = await fs.isDir(fullPath);
    if (isDir) {
      continue;
    }

    const stat = await fs.stat(fullPath);
    const category = getFileCategory(name);

    files.push({
      id: fullPath,
      name,
      path: fullPath,
      type: category,
      mimeType: getMimeType(name),
      size: Number(stat.size),
      createdAt: Number(stat.lastModified),
      modifiedAt: Number(stat.lastModified),
      parentFolder: targetDir,
    });
  }

  return files.sort((a, b) => b.modifiedAt - a.modifiedAt);
}

export async function listDirs(dirPath?: string): Promise<string[]> {
  const targetDir = dirPath ?? getBaseDir();
  const exists = await fs.isDir(targetDir);
  if (!exists) {
    return [];
  }

  const items = await fs.ls(targetDir);
  const dirs: string[] = [];

  for (const name of items) {
    const fullPath = `${targetDir}/${name}`;
    const isDir = await fs.isDir(fullPath);
    if (isDir) {
      dirs.push(name);
    }
  }

  return dirs;
}

export async function deleteFile(filePath: string): Promise<void> {
  const exists = await fs.exists(filePath);
  if (exists) {
    await fs.unlink(filePath);
  }
}

export async function renameFile(
  oldPath: string,
  newName: string,
): Promise<string> {
  const dir = oldPath.substring(0, oldPath.lastIndexOf('/'));
  const newPath = `${dir}/${newName}`;
  await fs.mv(oldPath, newPath);
  return newPath;
}

export async function moveFile(
  sourcePath: string,
  destDir: string,
): Promise<string> {
  const fileName = sourcePath.substring(sourcePath.lastIndexOf('/') + 1);
  const destPath = `${destDir}/${fileName}`;
  await fs.mv(sourcePath, destPath);
  return destPath;
}

export async function copyFile(
  sourcePath: string,
  destDir: string,
): Promise<string> {
  const fileName = sourcePath.substring(sourcePath.lastIndexOf('/') + 1);
  const destPath = `${destDir}/${fileName}`;
  await fs.cp(sourcePath, destPath);
  return destPath;
}

export async function getFileInfo(
  filePath: string,
): Promise<ManagedFile | null> {
  const exists = await fs.exists(filePath);
  if (!exists) {
    return null;
  }

  const stat = await fs.stat(filePath);
  const name = filePath.substring(filePath.lastIndexOf('/') + 1);

  return {
    id: filePath,
    name,
    path: filePath,
    type: getFileCategory(name),
    mimeType: getMimeType(name),
    size: Number(stat.size),
    createdAt: Number(stat.lastModified),
    modifiedAt: Number(stat.lastModified),
    parentFolder: filePath.substring(0, filePath.lastIndexOf('/')),
  };
}

export async function createFolder(
  parentDir: string,
  folderName: string,
): Promise<string> {
  const path = `${parentDir}/${folderName}`;
  await fs.mkdir(path);
  return path;
}

export async function getStorageInfo(): Promise<{
  used: number;
  appDir: string;
}> {
  const base = getBaseDir();
  let totalSize = 0;

  async function calcSize(dir: string): Promise<number> {
    let size = 0;
    const exists = await fs.isDir(dir);
    if (!exists) {
      return 0;
    }
    const items = await fs.ls(dir);
    for (const item of items) {
      const path = `${dir}/${item}`;
      const isDir = await fs.isDir(path);
      if (isDir) {
        size += await calcSize(path);
      } else {
        const stat = await fs.stat(path);
        size += Number(stat.size);
      }
    }
    return size;
  }

  totalSize = await calcSize(base);

  return {used: totalSize, appDir: base};
}

export function getAppDir(subDir?: keyof typeof APP_DIRS): string {
  const base = getBaseDir();
  if (subDir) {
    return `${base}/${APP_DIRS[subDir]}`;
  }
  return base;
}

function getMimeType(filename: string): string {
  const ext = getFileExtension(filename);
  const mimeMap: Record<string, string> = {
    pdf: 'application/pdf',
    mp3: 'audio/mpeg',
    wav: 'audio/wav',
    aac: 'audio/aac',
    flac: 'audio/flac',
    ogg: 'audio/ogg',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
    webp: 'image/webp',
    gif: 'image/gif',
    txt: 'text/plain',
    doc: 'application/msword',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    mp4: 'video/mp4',
    zip: 'application/zip',
  };
  return mimeMap[ext] ?? 'application/octet-stream';
}
