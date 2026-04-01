import ReactNativeBlobUtil from 'react-native-blob-util';
import {getAppDir} from './fileSystem';

const {fs} = ReactNativeBlobUtil;

/**
 * Creates a PDF from an array of image URIs.
 * Uses Android's PdfDocument API via a simple HTML-to-image approach.
 * For v1, we save images as individual pages in a folder,
 * which can be viewed as a "scan document".
 * Full PDF composition will use a native module in production.
 */
export async function createPdfFromImages(
  imageUris: string[],
  fileName: string,
): Promise<string> {
  const scansDir = getAppDir('SCANS');
  const pdfDir = `${scansDir}/${fileName}`;

  // Create a directory for this scan
  const exists = await fs.isDir(pdfDir);
  if (!exists) {
    await fs.mkdir(pdfDir);
  }

  // Copy images to the scan directory
  for (let i = 0; i < imageUris.length; i++) {
    const destPath = `${pdfDir}/page_${String(i + 1).padStart(3, '0')}.jpg`;
    const sourceExists = await fs.exists(imageUris[i]);
    if (sourceExists) {
      await fs.cp(imageUris[i], destPath);
    }
  }

  // Create a metadata file
  const metadata = {
    name: fileName,
    pageCount: imageUris.length,
    createdAt: Date.now(),
    format: 'scan-document',
  };

  await fs.writeFile(
    `${pdfDir}/metadata.json`,
    JSON.stringify(metadata),
    'utf8',
  );

  return pdfDir;
}

/**
 * Get pages from a scan document directory
 */
export async function getScanPages(scanDir: string): Promise<string[]> {
  const items = await fs.ls(scanDir);
  return items
    .filter(name => name.startsWith('page_') && name.endsWith('.jpg'))
    .sort()
    .map(name => `${scanDir}/${name}`);
}

/**
 * Delete a scan document
 */
export async function deleteScan(scanDir: string): Promise<void> {
  const exists = await fs.isDir(scanDir);
  if (exists) {
    // Delete all files in the directory
    const items = await fs.ls(scanDir);
    for (const item of items) {
      await fs.unlink(`${scanDir}/${item}`);
    }
    await fs.unlink(scanDir);
  }
}

/**
 * Get list of all scan documents
 */
export async function listScans(): Promise<
  Array<{
    name: string;
    path: string;
    pageCount: number;
    createdAt: number;
    thumbnailPath: string;
  }>
> {
  const scansDir = getAppDir('SCANS');
  const exists = await fs.isDir(scansDir);
  if (!exists) {
    return [];
  }

  const items = await fs.ls(scansDir);
  const scans = [];

  for (const item of items) {
    const scanPath = `${scansDir}/${item}`;
    const isDir = await fs.isDir(scanPath);
    if (!isDir) {
      continue;
    }

    const metadataPath = `${scanPath}/metadata.json`;
    const metaExists = await fs.exists(metadataPath);

    if (metaExists) {
      try {
        const metaStr = await fs.readFile(metadataPath, 'utf8');
        const meta = JSON.parse(metaStr);
        scans.push({
          name: meta.name ?? item,
          path: scanPath,
          pageCount: meta.pageCount ?? 0,
          createdAt: meta.createdAt ?? 0,
          thumbnailPath: `${scanPath}/page_001.jpg`,
        });
      } catch {
        // Skip invalid scan
      }
    }
  }

  return scans.sort((a, b) => b.createdAt - a.createdAt);
}
