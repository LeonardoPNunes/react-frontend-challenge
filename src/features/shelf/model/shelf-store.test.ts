import { beforeEach, describe, expect, it } from 'vitest';

import { useShelfStore } from '@/features/shelf/model/shelf-store';

const sampleBook = {
  id: 'book-1',
  title: 'Refactoring UI',
  authors: ['Adam Wathan'],
  description: null,
  publisher: null,
  publishedDate: '2018',
  thumbnail: null,
  previewLink: null,
  pageCount: null,
  categories: [],
  printType: 'BOOK',
};

describe('useShelfStore', () => {
  beforeEach(() => {
    useShelfStore.setState({ books: [] });
  });

  it('adds a book only once', () => {
    useShelfStore.getState().addBook(sampleBook);
    useShelfStore.getState().addBook(sampleBook);

    expect(useShelfStore.getState().books).toHaveLength(1);
  });

  it('updates status and removes book', () => {
    useShelfStore.getState().addBook(sampleBook);
    useShelfStore.getState().updateStatus('book-1', 'reading');

    expect(useShelfStore.getState().books[0]?.status).toBe('reading');

    useShelfStore.getState().removeBook('book-1');

    expect(useShelfStore.getState().books).toHaveLength(0);
  });
});
