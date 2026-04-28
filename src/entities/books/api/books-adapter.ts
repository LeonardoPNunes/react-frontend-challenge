import type { Book, SearchBooksResponse } from '@/entities/books/model/book';
import { htmlToText } from '@/shared/lib/html';

export type GoogleBookVolume = {
  id: string;
  volumeInfo?: {
    title?: string;
    authors?: string[];
    description?: string;
    publisher?: string;
    publishedDate?: string;
    previewLink?: string;
    pageCount?: number;
    categories?: string[];
    printType?: string;
    imageLinks?: {
      thumbnail?: string;
      smallThumbnail?: string;
    };
  };
};

export type GoogleBooksSearchPayload = {
  totalItems?: number;
  items?: GoogleBookVolume[];
};

const normalizeThumbnail = (thumbnail?: string) =>
  thumbnail?.replace('http://', 'https://') ?? null;

export const mapGoogleBookToBook = (book: GoogleBookVolume): Book => {
  const volumeInfo = book.volumeInfo ?? {};

  return {
    id: book.id,
    title: volumeInfo.title?.trim() || 'Titulo desconhecido',
    authors: volumeInfo.authors?.filter(Boolean) ?? [],
    description: htmlToText(volumeInfo.description),
    publisher: volumeInfo.publisher ?? null,
    publishedDate: volumeInfo.publishedDate ?? null,
    thumbnail: normalizeThumbnail(
      volumeInfo.imageLinks?.thumbnail ?? volumeInfo.imageLinks?.smallThumbnail,
    ),
    previewLink: volumeInfo.previewLink ?? null,
    pageCount: volumeInfo.pageCount ?? null,
    categories: volumeInfo.categories ?? [],
    printType: volumeInfo.printType ?? 'unknown',
  };
};

export const mapGoogleBooksSearchResponse = (
  payload: GoogleBooksSearchPayload,
  page: number,
  pageSize: number,
): SearchBooksResponse => ({
  items: payload.items?.map(mapGoogleBookToBook) ?? [],
  totalItems: payload.totalItems ?? 0,
  currentPage: page,
  pageSize,
});
