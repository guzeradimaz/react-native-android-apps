import {NativeModules} from 'react-native';

const {DocumentPickerModule} = NativeModules;

export interface PickedFile {
  uri: string;
  name: string;
  size: number;
  type: string;
}

export async function pickDocument(
  mimeTypes?: string[],
): Promise<PickedFile | null> {
  try {
    const result = await DocumentPickerModule.pick(mimeTypes ?? null);
    if (!result) {
      return null;
    }
    return {
      uri: result.uri,
      name: result.name ?? 'unknown',
      size: result.size ?? 0,
      type: result.type ?? 'application/octet-stream',
    };
  } catch {
    return null;
  }
}

export async function pickAudio(): Promise<PickedFile | null> {
  return pickDocument(['audio/*']);
}

export async function pickImage(): Promise<PickedFile | null> {
  return pickDocument(['image/*']);
}

export async function pickPdf(): Promise<PickedFile | null> {
  return pickDocument(['application/pdf']);
}
