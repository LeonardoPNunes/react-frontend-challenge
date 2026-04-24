import { Link } from '@tanstack/react-router';

import { useShelfStore } from '@/features/shelf/model/shelf-store';
import { ShelfTable } from '@/features/shelf/ui/shelf-table';
import { Button } from '@/shared/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/shared/ui/card';
import { EmptyState } from '@/shared/ui/empty-state';

export const ShelfPage = () => {
  const books = useShelfStore((state) => state.books);

  if (books.length === 0) {
    return (
      <EmptyState
        title="Sua estante ainda esta vazia"
        description="Adicione livros pela busca para acompanhar leitura, status e progresso."
        action={
          <Button asChild>
            <Link to="/discover">Adicionar livros</Link>
          </Button>
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Estante virtual</CardTitle>
          <CardDescription>
            Tabela com TanStack Table, ordenacao por titulo e status, persistida via Zustand.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ShelfTable data={books} />
        </CardContent>
      </Card>
    </div>
  );
};
