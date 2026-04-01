import {UserProgress, DEFAULT_PROGRESS} from '@/types';

let storage: any = null;

try {
  const {MMKV} = require('react-native-mmkv');
  storage = new MMKV({id: 'scilearn'});
} catch {
  // MMKV not available, use in-memory fallback
}

const PROGRESS_KEY = 'progress';
let memoryCache: string | null = null;

export function loadProgress(): UserProgress {
  try {
    const raw = storage
      ? storage.getString(PROGRESS_KEY)
      : memoryCache;
    if (raw) {
      return JSON.parse(raw) as UserProgress;
    }
    return {...DEFAULT_PROGRESS};
  } catch {
    return {...DEFAULT_PROGRESS};
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    const json = JSON.stringify(progress);
    if (storage) {
      storage.set(PROGRESS_KEY, json);
    } else {
      memoryCache = json;
    }
  } catch {
    // Silently fail
  }
}

export function resetProgress(): void {
  try {
    if (storage) {
      storage.delete(PROGRESS_KEY);
    } else {
      memoryCache = null;
    }
  } catch {
    // Silently fail
  }
}
