import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { Book } from '@/entities/books/model/book';
import { storageKeys } from '@/shared/lib/storage';

export type ShelfStatus = 'want-to-read' | 'reading' | 'finished';

export type ShelfBook = Book & {
  status: ShelfStatus;
  savedAt: string;
};

type ShelfState = {
  books: ShelfBook[];
  addBook: (book: Book) => void;
  removeBook: (bookId: string) => void;
  updateStatus: (bookId: string, status: ShelfStatus) => void;
  isSaved: (bookId: string) => boolean;
};

export const shelfStatusOptions: { value: ShelfStatus; label: string }[] = [
  { value: 'want-to-read', label: 'Quero ler' },
  { value: 'reading', label: 'Lendo' },
  { value: 'finished', label: 'Concluido' },
];

export const getShelfStatusLabel = (status: ShelfStatus) =>
  shelfStatusOptions.find((item) => item.value === status)?.label ?? status;

export const useShelfStore = create<ShelfState>()(
  persist(
    (set, get) => ({
      books: [],
      addBook: (book) =>
        set((state) => {
          if (state.books.some((item) => item.id === book.id)) {
            return state;
          }

          return {
            books: [
              {
                ...book,
                status: 'want-to-read',
                savedAt: new Date().toISOString(),
              },
              ...state.books,
            ],
          };
        }),
      removeBook: (bookId) =>
        set((state) => ({
          books: state.books.filter((book) => book.id !== bookId),
        })),
      updateStatus: (bookId, status) =>
        set((state) => ({
          books: state.books.map((book) =>
            book.id === bookId ? { ...book, status } : book,
          ),
        })),
      isSaved: (bookId) => get().books.some((book) => book.id === bookId),
    }),
    {
      name: storageKeys.shelf,
    },
  ),
);
