import {
  type GoogleBooksSearchPayload,
  type GoogleBookVolume,
  mapGoogleBooksSearchResponse,
  mapGoogleBookToBook,
} from '@/entities/books/api/books-adapter';
import type { Book, SearchBooksParams } from '@/entities/books/model/book';

const apiUrl =
  typeof import.meta.env.VITE_GOOGLE_BOOKS_API_URL === 'string'
    ? import.meta.env.VITE_GOOGLE_BOOKS_API_URL
    : '';

const API_URL = apiUrl || 'https://www.googleapis.com/books/v1';

const PAGE_SIZE = 12;

const buildUrl = (path: string, params?: Record<string, string>) => {
  const url = new URL(`${API_URL}${path}`);

  Object.entries(params ?? {}).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });

  return url.toString();
};

export const booksService = {
  pageSize: PAGE_SIZE,
  async search(params: SearchBooksParams) {
    const startIndex = (params.page - 1) * PAGE_SIZE;

    const response = await fetch(
      buildUrl('/volumes', {
        q: params.query,
        startIndex: String(startIndex),
        maxResults: String(PAGE_SIZE),
        printType: params.printType,
        orderBy: params.orderBy,
      }),
    );

    if (!response.ok) {
      throw new Error('Nao foi possivel buscar livros no momento.');
    }

    const payload = (await response.json()) as unknown;

    return mapGoogleBooksSearchResponse(
      payload as GoogleBooksSearchPayload,
      params.page,
      PAGE_SIZE,
    );
  },
  async getById(bookId: string): Promise<Book> {
    const response = await fetch(buildUrl(`/volumes/${bookId}`));

    if (!response.ok) {
      throw new Error('Nao foi possivel carregar os detalhes do livro.');
    }

    const payload = (await response.json()) as unknown;

    return mapGoogleBookToBook(payload as GoogleBookVolume);
  },
};
