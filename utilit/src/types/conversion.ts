export type ConversionCategory = 'document' | 'audio' | 'image';

export type AudioFormat = 'mp3' | 'wav' | 'aac' | 'flac' | 'ogg';
export type ImageFormat = 'jpg' | 'png' | 'webp';
export type DocumentFormat = 'pdf' | 'txt' | 'image';

export interface ConversionOptions {
  quality?: number;
  bitrate?: number;
  sampleRate?: number;
  width?: number;
  height?: number;
  maintainAspectRatio?: boolean;
}

export interface ConversionJob {
  id: string;
  sourceFilePath: string;
  sourceFileName: string;
  targetFormat: string;
  options: ConversionOptions;
  status: 'queued' | 'processing' | 'complete' | 'error';
  progress: number;
  outputFilePath?: string;
  error?: string;
  createdAt: number;
}
