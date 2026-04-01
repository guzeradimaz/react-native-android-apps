import {create} from 'zustand';
import {persist, createJSONStorage} from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface SettingsState {
  defaultScanQuality: 'low' | 'medium' | 'high';
  defaultConversionQuality: number;
  fileViewMode: 'list' | 'grid';
  setDefaultScanQuality: (quality: 'low' | 'medium' | 'high') => void;
  setDefaultConversionQuality: (quality: number) => void;
  setFileViewMode: (mode: 'list' | 'grid') => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    set => ({
      defaultScanQuality: 'high',
      defaultConversionQuality: 80,
      fileViewMode: 'list',
      setDefaultScanQuality: quality => set({defaultScanQuality: quality}),
      setDefaultConversionQuality: quality =>
        set({defaultConversionQuality: quality}),
      setFileViewMode: mode => set({fileViewMode: mode}),
    }),
    {
      name: 'settings-storage',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
