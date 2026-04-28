import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  type SortingState,
  useReactTable,
} from "@tanstack/react-table";
import { ArrowUpDown, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";

import type {
  ShelfBook,
  ShelfStatus,
} from "@/features/shelf/model/shelf-store";
import {
  shelfStatusOptions,
  useShelfStore,
} from "@/features/shelf/model/shelf-store";
import { formatPublishedDate } from "@/shared/lib/formatters";
import { BookCover } from "@/shared/ui/book-cover";
import { Button } from "@/shared/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/shared/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/table";

import { ShelfStatusBadge } from "./shelf-status-badge";

const columnHelper = createColumnHelper<ShelfBook>();

export const ShelfTable = ({ data }: { data: ShelfBook[] }) => {
  const [sorting, setSorting] = useState<SortingState>([
    { id: "savedAt", desc: true },
  ]);
  const removeBook = useShelfStore((state) => state.removeBook);
  const updateStatus = useShelfStore((state) => state.updateStatus);

  const columns = useMemo(
    () => [
      columnHelper.accessor("thumbnail", {
        header: "Capa",
        cell: ({ row }) => (
          <div className="relative">
            <BookCover
              src={row.original.thumbnail}
              alt={row.original.title}
              className="h-16 w-12 bg-muted"
            />
            <div className="hidden h-16 w-12 items-center justify-center rounded-xl bg-muted text-[10px] text-muted-foreground">
              Sem capa
            </div>
          </div>
        ),
        enableSorting: false,
      }),
      columnHelper.accessor("title", {
        header: ({ column }) => (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Titulo
            <ArrowUpDown className="h-4 w-4" />
          </Button>
        ),
        cell: ({ row }) => (
          <div className="min-w-[120px]">
            <p className="font-medium">{row.original.title}</p>
            <p className="text-xs text-muted-foreground">
              {row.original.authors.length > 0
                ? row.original.authors.join(", ")
                : "Autor desconhecido"}
            </p>
          </div>
        ),
      }),
      columnHelper.accessor("authors", {
        header: ({ column }) => (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Autor
            <ArrowUpDown className="h-4 w-4" />
          </Button>
        ),
        cell: ({ row }) => (
          <div className="min-w-[120px]">
            <p className="font-medium">
              {row.original.authors.length > 0
                ? row.original.authors.join(", ")
                : "Autor desconhecido"}
            </p>
          </div>
        ),
      }),
      columnHelper.accessor("publishedDate", {
        header: "Publicacao",
        cell: ({ getValue }) => formatPublishedDate(getValue()),
      }),
      columnHelper.accessor("status", {
        header: ({ column }) => (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Status
            <ArrowUpDown className="h-4 w-4" />
          </Button>
        ),
        cell: ({ row }) => (
          <div className="flex min-w-[180px] items-center gap-3">
            <ShelfStatusBadge status={row.original.status} />
            <Select
              value={row.original.status}
              onValueChange={(value) =>
                updateStatus(row.original.id, value as ShelfStatus)
              }
            >
              <SelectTrigger className="h-9 rounded-xl" />
              <SelectContent>
                {shelfStatusOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ),
      }),
      columnHelper.display({
        id: "actions",
        header: "Acoes",
        cell: ({ row }) => (
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => removeBook(row.original.id)}
          >
            <Trash2 className="h-4 w-4" />
            Remover
          </Button>
        ),
      }),
      columnHelper.accessor("savedAt", {
        header: "",
        cell: () => null,
      }),
    ],
    [removeBook, updateStatus],
  );

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="overflow-hidden rounded-[1.5rem] border border-border/70 bg-card shadow-soft">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className={
                      header.column.id === "savedAt" ? "hidden" : undefined
                    }
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className={
                      cell.column.id === "savedAt" ? "hidden" : undefined
                    }
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
