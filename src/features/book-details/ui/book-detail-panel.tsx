import { ExternalLink } from 'lucide-react';
import { toast } from 'sonner';

import type { Book } from '@/entities/books/model/book';
import { useShelfStore } from '@/features/shelf/model/shelf-store';
import { formatPublishedDate } from '@/shared/lib/formatters';
import { Badge } from '@/shared/ui/badge';
import { BookCover } from '@/shared/ui/book-cover';
import { Button } from '@/shared/ui/button';
import { Card, CardContent } from '@/shared/ui/card';

export const BookDetailPanel = ({ book }: { book: Book }) => {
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
      <CardContent className="grid gap-8 p-6 lg:grid-cols-[240px_minmax(0,1fr)]">
        <div className="space-y-4">
          <div className="relative">
            <BookCover
              src={book.thumbnail}
              alt={book.title}
              className="h-[340px] w-full bg-muted"
            />
            <div className="hidden h-[340px] w-full items-center justify-center rounded-2xl bg-muted text-muted-foreground">
              Sem capa
            </div>
          </div>
          <Button className="w-full" type="button" onClick={handleToggleShelf}>
            {isSaved ? 'Remover da estante' : 'Adicionar a estante'}
          </Button>
          {book.previewLink ? (
            <Button asChild className="w-full" variant="outline">
              <a href={book.previewLink} rel="noreferrer" target="_blank">
                Abrir preview
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          ) : null}
        </div>

        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <Badge>{book.printType}</Badge>
              {book.categories.slice(0, 2).map((category) => (
                <Badge key={category} className="bg-muted text-muted-foreground">
                  {category}
                </Badge>
              ))}
            </div>
            <h2 className="text-3xl font-semibold leading-tight">{book.title}</h2>
            <p className="text-lg text-muted-foreground">
              {book.authors.length > 0 ? book.authors.join(', ') : 'Autor desconhecido'}
            </p>
          </div>

          <div className="grid gap-4 rounded-[1.5rem] bg-muted/50 p-4 md:grid-cols-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Publicacao
              </p>
              <p className="mt-2 font-medium">{formatPublishedDate(book.publishedDate)}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Editora
              </p>
              <p className="mt-2 font-medium">{book.publisher ?? 'Nao informado'}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Paginas
              </p>
              <p className="mt-2 font-medium">{book.pageCount ?? 'Nao informado'}</p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Sinopse</h3>
            <p className="whitespace-pre-wrap text-sm leading-7 text-muted-foreground">
              {book.description ?? 'A Google Books API nao retornou sinopse para este livro.'}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
