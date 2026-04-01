import Share from 'react-native-share';

export async function shareFile(filePath: string, mimeType: string): Promise<void> {
  await Share.open({
    url: `file://${filePath}`,
    type: mimeType,
  });
}

export async function shareMultipleFiles(
  filePaths: string[],
): Promise<void> {
  await Share.open({
    urls: filePaths.map(p => `file://${p}`),
  });
}
