export type Book = {
  id: string;
  title: string;
  authors: string[];
  description: string | null;
  publisher: string | null;
  publishedDate: string | null;
  thumbnail: string | null;
  previewLink: string | null;
  pageCount: number | null;
  categories: string[];
  printType: string;
};

export type SearchBooksParams = {
  query: string;
  page: number;
  printType: 'all' | 'books' | 'magazines';
  orderBy: 'relevance' | 'newest';
};

export type SearchBooksResponse = {
  items: Book[];
  totalItems: number;
  currentPage: number;
  pageSize: number;
};
