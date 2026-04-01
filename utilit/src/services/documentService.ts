import {NativeModules} from 'react-native';
import {getAppDir} from './fileSystem';

const {PdfUtilsModule} = NativeModules;

export async function pdfToImages(
  pdfPath: string,
): Promise<{pageCount: number; paths: string[]}> {
  const outputDir = `${getAppDir('CONVERSIONS')}/pdf_images_${Date.now()}`;
  const result = await PdfUtilsModule.pdfToImages(pdfPath, outputDir);
  return {
    pageCount: result.pageCount,
    paths: result.paths as string[],
  };
}

export async function imagesToPdf(
  imagePaths: string[],
  outputName: string,
): Promise<{path: string; pageCount: number}> {
  const outputPath = `${getAppDir('CONVERSIONS')}/${outputName}.pdf`;
  const result = await PdfUtilsModule.imagesToPdf(imagePaths, outputPath);
  return {
    path: result.path,
    pageCount: result.pageCount,
  };
}

export async function pdfToText(
  pdfPath: string,
  outputName: string,
): Promise<{path: string; text: string; pageCount: number}> {
  const outputPath = `${getAppDir('CONVERSIONS')}/${outputName}.txt`;
  const result = await PdfUtilsModule.pdfToText(pdfPath, outputPath);
  return {
    path: result.path,
    text: result.text,
    pageCount: result.pageCount,
  };
}

export async function getPdfInfo(
  pdfPath: string,
): Promise<{pageCount: number; width?: number; height?: number}> {
  return await PdfUtilsModule.getPdfInfo(pdfPath);
}
