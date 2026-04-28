import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { Loader2, Search } from "lucide-react";
import { useRef, useState } from "react";

import { booksQueries } from "@/entities/books/api/books-queries";
import { BookCard } from "@/features/books-discovery/ui/book-card";
import { BooksGridSkeleton } from "@/features/books-discovery/ui/books-grid-skeleton";
import { SearchFiltersForm } from "@/features/books-discovery/ui/search-filters-form";
import { useDebouncedValue } from "@/shared/lib/debounce";
import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { EmptyState } from "@/shared/ui/empty-state";
import { Input } from "@/shared/ui/input";

export const DiscoverPage = () => {
  const [search, setSearch] = useState("clean architecture");
  const [filters, setFilters] = useState<{
    printType: "all" | "books" | "magazines";
    orderBy: "relevance" | "newest";
  }>({
    printType: "all",
    orderBy: "relevance",
  });
  const [page, setPage] = useState(1);
  const resultsSectionRef = useRef<HTMLDivElement | null>(null);

  const debouncedSearch = useDebouncedValue(search, 600);
  const query = useQuery(
    booksQueries.search({
      query: debouncedSearch,
      page,
      orderBy: filters.orderBy,
      printType: filters.printType,
    }),
  );

  const totalPages = Math.max(
    1,
    Math.ceil((query.data?.totalItems ?? 0) / (query.data?.pageSize ?? 12)),
  );

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    const resultsTop = resultsSectionRef.current?.getBoundingClientRect().top;

    if (resultsTop === undefined) {
      return;
    }

    window.scrollTo({
      top: window.scrollY + resultsTop - 96,
      behavior: "smooth",
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Descoberta de livros</CardTitle>
          <CardDescription>
            Pesquise por titulo, autor ou assunto.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              className="pl-11"
              placeholder="Busque por livros, autores ou temas"
            />
          </div>

          <SearchFiltersForm
            values={filters}
            onChange={(nextFilters) => {
              setFilters(nextFilters);
              setPage(1);
            }}
          />
        </CardContent>
      </Card>

      {query.isPending ? <BooksGridSkeleton /> : null}

      {!query.isPending && debouncedSearch.trim().length === 0 ? (
        <EmptyState
          title="Comece uma busca"
          description="Digite um termo para pesquisar na Google Books API."
        />
      ) : null}

      {query.isError ? (
        <EmptyState
          title="Nao foi possivel carregar os livros"
          description={query.error.message}
          action={
            <Button type="button" onClick={() => void query.refetch()}>
              Tentar novamente
            </Button>
          }
        />
      ) : null}

      {!query.isPending &&
      !query.isError &&
      (query.data?.items.length ?? 0) === 0 &&
      debouncedSearch.trim().length > 0 ? (
        <EmptyState
          title="Nenhum livro encontrado"
          description="Tente outro termo de busca ou ajuste os filtros aplicados."
        />
      ) : null}

      {!query.isPending &&
      !query.isError &&
      (query.data?.items.length ?? 0) > 0 ? (
        <div ref={resultsSectionRef} className="space-y-3">
          {query.isFetching ? (
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              Atualizando resultados...
            </p>
          ) : null}
          <div className="grid gap-4 lg:grid-cols-2">
            {query.data?.items.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>

          <div className="flex flex-col gap-3 rounded-[1.5rem] border border-border/70 bg-card p-4 shadow-soft sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              Pagina {page} de {totalPages}
            </p>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={page === 1 || query.isFetching}
                onClick={() => handlePageChange(page - 1)}
              >
                Anterior
              </Button>
              <Button
                type="button"
                disabled={page >= totalPages || query.isFetching}
                onClick={() => handlePageChange(page + 1)}
              >
                Proxima
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      <Card className="bg-secondary/35">
        <CardContent className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg font-semibold">Quer revisar sua colecao?</p>
            <p className="text-sm text-muted-foreground">
              Acesse a estante para alterar status, ordenar por titulo ou
              finalizar leituras.
            </p>
          </div>
          <Button asChild variant="secondary">
            <Link to="/shelf">Abrir estante</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};
