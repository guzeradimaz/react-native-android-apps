import ImageCropPicker from 'react-native-image-crop-picker';
import ReactNativeBlobUtil from 'react-native-blob-util';
import {getAppDir} from './fileSystem';
import {getFileExtension} from '@/utils/fileTypes';

export type ImageOutputFormat = 'jpg' | 'png';

interface ImageConvertOptions {
  quality?: number; // 0-100
  width?: number;
  height?: number;
  maintainAspectRatio?: boolean;
}

export async function convertImage(
  inputPath: string,
  outputFormat: ImageOutputFormat,
  options: ImageConvertOptions = {},
): Promise<string> {
  const conversionsDir = getAppDir('CONVERSIONS');
  const baseName = inputPath
    .split('/')
    .pop()!
    .replace(`.${getFileExtension(inputPath)}`, '');

  const cropperOptions: any = {
    path: inputPath,
    compressImageQuality: (options.quality ?? 80) / 100,
    mediaType: 'photo' as const,
    includeBase64: false,
  };

  if (options.width) {
    cropperOptions.width = options.width;
  }
  if (options.height) {
    cropperOptions.height = options.height;
  }

  // Use image-crop-picker for compression/resizing
  const result = await ImageCropPicker.openCropper(cropperOptions);

  const outputPath = `${conversionsDir}/${baseName}.${outputFormat}`;

  // Copy result to our output path
  if (result.path) {
    await ReactNativeBlobUtil.fs.cp(result.path, outputPath);
  }

  return outputPath;
}

export async function compressImage(
  inputPath: string,
  quality: number = 70,
): Promise<string> {
  const conversionsDir = getAppDir('CONVERSIONS');
  const fileName = inputPath.split('/').pop()!;
  const outputPath = `${conversionsDir}/compressed_${fileName}`;

  const result = await ImageCropPicker.openCropper({
    path: inputPath,
    compressImageQuality: quality / 100,
    mediaType: 'photo' as const,
    includeBase64: false,
  });

  if (result.path) {
    await ReactNativeBlobUtil.fs.cp(result.path, outputPath);
  }

  return outputPath;
}
