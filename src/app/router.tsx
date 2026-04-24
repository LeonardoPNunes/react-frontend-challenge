/* eslint-disable @typescript-eslint/only-throw-error */
/* eslint-disable react-refresh/only-export-components */

import type { QueryClient } from '@tanstack/react-query';
import {
  createRootRouteWithContext,
  createRoute,
  createRouter,
  Outlet,
  redirect,
} from '@tanstack/react-router';

import { useAuthStore } from '@/features/auth/model/auth-store';
import { BookDetailsPage } from '@/pages/book-details-page';
import { DiscoverPage } from '@/pages/discover-page';
import { LoginPage } from '@/pages/login-page';
import { ShelfPage } from '@/pages/shelf-page';
import { queryClient } from '@/shared/api/query-client';
import { PageShell } from '@/shared/ui/page-shell';

type RouterContext = {
  queryClient: QueryClient;
};

const rootRoute = createRootRouteWithContext<RouterContext>()({
  component: () => <Outlet />,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  beforeLoad: () => {
    if (useAuthStore.getState().isAuthenticated()) {
      throw redirect({ to: '/discover' });
    }
  },
  component: LoginRoutePage,
});

const appRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: '_app',
  beforeLoad: () => {
    if (!useAuthStore.getState().isAuthenticated()) {
      throw redirect({ to: '/login' });
    }
  },
  component: PageShell,
});

const discoverRoute = createRoute({
  getParentRoute: () => appRoute,
  path: '/discover',
  component: DiscoverRoutePage,
});

const shelfRoute = createRoute({
  getParentRoute: () => appRoute,
  path: '/shelf',
  component: ShelfRoutePage,
});

const bookDetailsRoute = createRoute({
  getParentRoute: () => appRoute,
  path: '/book/$bookId',
  component: BookDetailsRoutePage,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  beforeLoad: () => {
    throw redirect({
      to: useAuthStore.getState().isAuthenticated() ? '/discover' : '/login',
    });
  },
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  appRoute.addChildren([discoverRoute, shelfRoute, bookDetailsRoute]),
]);

export const router = createRouter({
  routeTree,
  context: {
    queryClient,
  },
  defaultPreload: 'intent',
  defaultPreloadStaleTime: 0,
});

function LoginRoutePage() {
  const navigate = loginRoute.useNavigate();

  return <LoginPage navigate={navigate} />;
}

function DiscoverRoutePage() {
  return <DiscoverPage />;
}

function ShelfRoutePage() {
  return <ShelfPage />;
}

function BookDetailsRoutePage() {
  const { bookId } = bookDetailsRoute.useParams();

  return <BookDetailsPage bookId={bookId} />;
}
