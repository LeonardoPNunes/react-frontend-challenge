import { Skeleton } from '@/shared/ui/skeleton';

export const BooksGridSkeleton = () => (
  <div className="grid gap-4 lg:grid-cols-2">
    {Array.from({ length: 6 }).map((_, index) => (
      <div
        key={index}
        className="rounded-[1.5rem] border border-border/70 bg-card p-4 shadow-soft"
      >
        <div className="grid gap-4 sm:grid-cols-[112px_minmax(0,1fr)]">
          <Skeleton className="h-40 w-full sm:w-28" />
          <div className="space-y-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-10 w-40" />
          </div>
        </div>
      </div>
    ))}
  </div>
);
