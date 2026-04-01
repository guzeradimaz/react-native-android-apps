import {create} from 'zustand';
import {persist, createJSONStorage} from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type {ManagedFile} from '@/types/files';

interface FileState {
  files: ManagedFile[];
  recentFiles: ManagedFile[];
  favorites: string[];
  currentPath: string | null;

  setFiles: (files: ManagedFile[]) => void;
  addFile: (file: ManagedFile) => void;
  removeFile: (fileId: string) => void;
  updateFile: (fileId: string, updates: Partial<ManagedFile>) => void;
  addToRecent: (file: ManagedFile) => void;
  toggleFavorite: (fileId: string) => void;
  setCurrentPath: (path: string | null) => void;
  clearRecent: () => void;
}

const MAX_RECENT = 20;

export const useFileStore = create<FileState>()(
  persist(
    set => ({
      files: [],
      recentFiles: [],
      favorites: [],
      currentPath: null,

      setFiles: files => set({files}),

      addFile: file =>
        set(state => ({
          files: [file, ...state.files.filter(f => f.id !== file.id)],
        })),

      removeFile: fileId =>
        set(state => ({
          files: state.files.filter(f => f.id !== fileId),
          recentFiles: state.recentFiles.filter(f => f.id !== fileId),
          favorites: state.favorites.filter(id => id !== fileId),
        })),

      updateFile: (fileId, updates) =>
        set(state => ({
          files: state.files.map(f =>
            f.id === fileId ? {...f, ...updates} : f,
          ),
          recentFiles: state.recentFiles.map(f =>
            f.id === fileId ? {...f, ...updates} : f,
          ),
        })),

      addToRecent: file =>
        set(state => {
          const filtered = state.recentFiles.filter(f => f.id !== file.id);
          return {
            recentFiles: [file, ...filtered].slice(0, MAX_RECENT),
          };
        }),

      toggleFavorite: fileId =>
        set(state => ({
          favorites: state.favorites.includes(fileId)
            ? state.favorites.filter(id => id !== fileId)
            : [...state.favorites, fileId],
        })),

      setCurrentPath: path => set({currentPath: path}),

      clearRecent: () => set({recentFiles: []}),
    }),
    {
      name: 'file-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        recentFiles: state.recentFiles,
        favorites: state.favorites,
      }),
    },
  ),
);
