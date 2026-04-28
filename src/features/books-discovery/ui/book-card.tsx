import { Link } from '@tanstack/react-router';
import { ExternalLink } from 'lucide-react';
import { toast } from 'sonner';

import type { Book } from '@/entities/books/model/book';
import { useShelfStore } from '@/features/shelf/model/shelf-store';
import { formatPublishedDate } from '@/shared/lib/formatters';
import { BookCover } from '@/shared/ui/book-cover';
import { Button } from '@/shared/ui/button';
import { Card, CardContent } from '@/shared/ui/card';

export const BookCard = ({ book }: { book: Book }) => {
  const addBook = useShelfStore((state) => state.addBook);
  const removeBook = useShelfStore((state) => state.removeBook);
  const isSaved = useShelfStore((state) => state.isSaved(book.id));

  const handleToggleShelf = () => {
    if (isSaved) {
      removeBook(book.id);
      toast.success('Livro removido da estante.');
      return;
    }

    addBook(book);
    toast.success('Livro adicionado a estante.');
  };

  return (
    <Card className="overflow-hidden">
      <CardContent className="grid gap-4 p-4">
        <div className="grid gap-4 sm:grid-cols-[112px_minmax(0,1fr)]">
          <div className="relative">
            <BookCover
              src={book.thumbnail}
              alt={book.title}
              className="h-40 w-full bg-muted sm:w-28"
            />
            <div className="hidden h-40 w-full items-center justify-center rounded-2xl bg-muted text-muted-foreground sm:w-28">
              Sem capa
            </div>
          </div>

          <div className="min-w-0 space-y-3">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                {book.printType}
              </p>
              <h3 className="line-clamp-2 text-lg font-semibold">{book.title}</h3>
              <p className="text-sm text-muted-foreground">
                {book.authors.length > 0 ? book.authors.join(', ') : 'Autor desconhecido'}
              </p>
            </div>

            <p className="line-clamp-3 text-sm text-muted-foreground">
              {book.description ?? 'Sem sinopse disponivel para este livro.'}
            </p>

            <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
              <span>Publicado em {formatPublishedDate(book.publishedDate)}</span>
              {book.publisher ? <span>Editora {book.publisher}</span> : null}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button asChild variant="outline">
            <Link to="/book/$bookId" params={{ bookId: book.id }}>
              Ver detalhes
            </Link>
          </Button>
          <Button type="button" onClick={handleToggleShelf}>
            {isSaved ? 'Remover da estante' : 'Adicionar a estante'}
          </Button>
          {book.previewLink ? (
            <Button asChild type="button" variant="ghost">
              <a href={book.previewLink} target="_blank" rel="noreferrer">
                Preview
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
};
