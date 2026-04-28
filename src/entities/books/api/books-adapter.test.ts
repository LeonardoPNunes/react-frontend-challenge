import { describe, expect, it } from 'vitest';

import { mapGoogleBookToBook } from '@/entities/books/api/books-adapter';

describe('mapGoogleBookToBook', () => {
  it('normalizes nested google books payload', () => {
    const book = mapGoogleBookToBook({
      id: 'book-1',
      volumeInfo: {
        title: 'Domain-Driven Design',
        authors: ['Eric Evans'],
        imageLinks: {
          thumbnail: 'http://books.google.com/ddd.jpg',
        },
      },
    });

    expect(book).toMatchObject({
      id: 'book-1',
      title: 'Domain-Driven Design',
      authors: ['Eric Evans'],
      thumbnail: 'https://books.google.com/ddd.jpg',
    });
  });

  it('returns fallbacks for incomplete payloads', () => {
    const book = mapGoogleBookToBook({
      id: 'book-2',
    });

    expect(book.title).toBe('Titulo desconhecido');
    expect(book.authors).toEqual([]);
    expect(book.thumbnail).toBeNull();
  });
});
