import type { InputHTMLAttributes } from 'react';

import { cn } from '@/shared/lib/cn';

export const Input = ({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) => (
  <input
    className={cn(
      'flex h-11 w-full rounded-full border border-input bg-background px-4 py-2 text-sm outline-none transition placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring',
      className,
    )}
    {...props}
  />
);
