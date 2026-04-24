import { useQuery } from '@tanstack/react-query';

import { booksQueries } from '@/entities/books/api/books-queries';
import { BookDetailPanel } from '@/features/book-details/ui/book-detail-panel';
import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';
import { Skeleton } from '@/shared/ui/skeleton';

type BookDetailsPageProps = {
  bookId: string;
};

export const BookDetailsPage = ({ bookId }: BookDetailsPageProps) => {
  const query = useQuery(booksQueries.detail(bookId));

  if (query.isPending) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-[420px] w-full rounded-[1.5rem]" />
      </div>
    );
  }

  if (query.isError) {
    return (
      <EmptyState
        title="Detalhes indisponiveis"
        description="Nao foi possivel carregar este livro agora."
        action={
          <Button type="button" onClick={() => void query.refetch()}>
            Tentar novamente
          </Button>
        }
      />
    );
  }

  return <BookDetailPanel book={query.data} />;
};
