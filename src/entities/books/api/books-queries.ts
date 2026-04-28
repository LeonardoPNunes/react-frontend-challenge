import { keepPreviousData, queryOptions } from '@tanstack/react-query';

import { booksService } from '@/entities/books/api/books-service';
import type { SearchBooksParams } from '@/entities/books/model/book';

export const booksQueries = {
  search: (params: SearchBooksParams) =>
    queryOptions({
      queryKey: ['books', 'search', params],
      queryFn: () => booksService.search(params),
      enabled: params.query.trim().length > 0,
      placeholderData: keepPreviousData,
    }),
  detail: (bookId: string) =>
    queryOptions({
      queryKey: ['books', 'detail', bookId],
      queryFn: () => booksService.getById(bookId),
    }),
};
