export type AudioOutputFormat = 'mp3' | 'wav' | 'aac' | 'flac' | 'ogg';

interface AudioConvertOptions {
  bitrate?: number;
  sampleRate?: number;
}

/**
 * Audio conversion placeholder.
 * ffmpeg-kit-react-native is currently unavailable on Maven Central.
 * Will be replaced with a working FFmpeg solution or cloud API.
 */
export async function convertAudio(
  _inputPath: string,
  _outputFormat: AudioOutputFormat,
  _options: AudioConvertOptions = {},
): Promise<string> {
  throw new Error(
    'Audio conversion is not yet available. FFmpeg integration coming soon.',
  );
}
