import { BookOpenText } from 'lucide-react';

import { cn } from '@/shared/lib/cn';

type BookCoverProps = {
  src: string | null;
  alt: string;
  className?: string;
};

export const BookCover = ({ src, alt, className }: BookCoverProps) => {
  if (!src) {
    return (
      <div
        className={cn(
          'flex items-center justify-center rounded-2xl bg-muted text-muted-foreground',
          className,
        )}
      >
        <BookOpenText className="h-8 w-8" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={cn('rounded-2xl object-cover', className)}
      loading="lazy"
      onError={(event) => {
        event.currentTarget.style.display = 'none';
        const fallback = event.currentTarget.nextElementSibling as HTMLElement | null;
        if (fallback) {
          fallback.style.display = 'flex';
        }
      }}
    />
  );
};
