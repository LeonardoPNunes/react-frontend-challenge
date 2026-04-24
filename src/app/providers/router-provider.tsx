import { QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import { Toaster } from 'sonner';

import { router } from '@/app/router';
import { queryClient } from '@/shared/api/query-client';
import { ThemeSync } from '@/shared/theme/theme-sync';

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export const AppRouterProvider = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeSync />
      <RouterProvider router={router} />
      <Toaster richColors position="top-right" />
      <TanStackRouterDevtools position="bottom-right" />
    </QueryClientProvider>
  );
};
