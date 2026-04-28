import { Link, Outlet, useRouterState } from '@tanstack/react-router';
import { BookOpen, LibraryBig, LogOut, Search } from 'lucide-react';

import { useAuthStore } from '@/features/auth/model/auth-store';
import { Button } from '@/shared/ui/button';
import { ThemeToggle } from '@/shared/ui/theme-toggle';

const navigationItems = [
  {
    to: '/discover',
    label: 'Descobrir',
    icon: Search,
  },
  {
    to: '/shelf',
    label: 'Estante',
    icon: LibraryBig,
  },
] as const;

export const PageShell = () => {
  const logout = useAuthStore((state) => state.logout);
  const location = useRouterState({ select: (state) => state.location.pathname });

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-border/70 bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-soft">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                Libris
              </p>
              <h1 className="text-lg font-semibold">Sua biblioteca pessoal</h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button type="button" variant="outline" size="sm" onClick={logout}>
              <LogOut className="h-4 w-4" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="h-fit rounded-[1.5rem] border border-border/70 bg-card/95 p-3 shadow-soft">
          <nav className="space-y-2">
            {navigationItems.map(({ to, label, icon: Icon }) => {
              const isActive = location.startsWith(to);

              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
