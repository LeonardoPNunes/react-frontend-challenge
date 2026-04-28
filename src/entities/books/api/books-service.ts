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
const apiKey =
  typeof import.meta.env.VITE_GOOGLE_BOOKS_API_KEY === 'string'
    ? import.meta.env.VITE_GOOGLE_BOOKS_API_KEY
    : '';

const API_URL = apiUrl || 'https://www.googleapis.com/books/v1';

const PAGE_SIZE = 12;

const parsePublishedDate = (value: string | null) => {
  if (!value) {
    return Number.NEGATIVE_INFINITY;
  }

  const normalizedValue =
    value.length === 4
      ? `${value}-01-01`
      : value.length === 7
        ? `${value}-01`
        : value;
  const timestamp = Date.parse(normalizedValue);

  return Number.isNaN(timestamp) ? Number.NEGATIVE_INFINITY : timestamp;
};

const buildUrl = (path: string, params?: Record<string, string>) => {
  const url = new URL(`${API_URL}${path}`);

  Object.entries(params ?? {}).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });

  if (apiKey) {
    url.searchParams.set('key', apiKey);
  }

  return url.toString();
};

type GoogleBooksErrorPayload = {
  error?: {
    code?: number;
    message?: string;
    status?: string;
  };
};

const getGoogleBooksErrorMessage = async (
  response: Response,
  fallbackMessage: string,
) => {
  const payload = (await response.json().catch(() => null)) as GoogleBooksErrorPayload | null;
  const errorCode = payload?.error?.code ?? response.status;
  const errorMessage = payload?.error?.message ?? '';

  if (errorCode === 429) {
    return 'Google Books API quota exceeded. Add VITE_GOOGLE_BOOKS_API_KEY to your .env or try again later.';
  }

  if (errorMessage) {
    return errorMessage;
  }

  return fallbackMessage;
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
      throw new Error(
        await getGoogleBooksErrorMessage(
          response,
          'Unable to search books right now.',
        ),
      );
    }

    const payload = (await response.json()) as unknown;

    const mappedResponse = mapGoogleBooksSearchResponse(
      payload as GoogleBooksSearchPayload,
      params.page,
      PAGE_SIZE,
    );

    if (params.orderBy === 'newest') {
      return {
        ...mappedResponse,
        items: [...mappedResponse.items].sort(
          (a, b) =>
            parsePublishedDate(b.publishedDate) -
            parsePublishedDate(a.publishedDate),
        ),
      };
    }

    return mappedResponse;
  },
  async getById(bookId: string): Promise<Book> {
    const response = await fetch(buildUrl(`/volumes/${bookId}`));

    if (!response.ok) {
      throw new Error(
        await getGoogleBooksErrorMessage(
          response,
          'Unable to load book details right now.',
        ),
      );
    }

    const payload = (await response.json()) as unknown;

    return mapGoogleBookToBook(payload as GoogleBookVolume);
  },
};
