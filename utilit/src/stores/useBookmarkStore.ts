import {create} from 'zustand';
import {persist, createJSONStorage} from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Bookmark {
  page: number;
  label?: string;
  createdAt: number;
}

interface BookmarkState {
  bookmarks: Record<string, Bookmark[]>; // fileId -> bookmarks
  readingPositions: Record<string, number>; // fileId -> last page

  addBookmark: (fileId: string, page: number, label?: string) => void;
  removeBookmark: (fileId: string, page: number) => void;
  getBookmarks: (fileId: string) => Bookmark[];
  isBookmarked: (fileId: string, page: number) => boolean;
  setReadingPosition: (fileId: string, page: number) => void;
  getReadingPosition: (fileId: string) => number;
}

export const useBookmarkStore = create<BookmarkState>()(
  persist(
    (set, get) => ({
      bookmarks: {},
      readingPositions: {},

      addBookmark: (fileId, page, label) =>
        set(state => {
          const existing = state.bookmarks[fileId] ?? [];
          if (existing.some(b => b.page === page)) {
            return state;
          }
          return {
            bookmarks: {
              ...state.bookmarks,
              [fileId]: [
                ...existing,
                {page, label, createdAt: Date.now()},
              ].sort((a, b) => a.page - b.page),
            },
          };
        }),

      removeBookmark: (fileId, page) =>
        set(state => ({
          bookmarks: {
            ...state.bookmarks,
            [fileId]: (state.bookmarks[fileId] ?? []).filter(
              b => b.page !== page,
            ),
          },
        })),

      getBookmarks: fileId => get().bookmarks[fileId] ?? [],

      isBookmarked: (fileId, page) =>
        (get().bookmarks[fileId] ?? []).some(b => b.page === page),

      setReadingPosition: (fileId, page) =>
        set(state => ({
          readingPositions: {
            ...state.readingPositions,
            [fileId]: page,
          },
        })),

      getReadingPosition: fileId => get().readingPositions[fileId] ?? 0,
    }),
    {
      name: 'bookmark-storage',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
