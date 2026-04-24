import { MoonStar, SunMedium } from 'lucide-react';

import { useThemeStore } from '@/shared/theme/theme-store';
import { Button } from '@/shared/ui/button';

export const ThemeToggle = () => {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      aria-label="Alternar tema"
    >
      {theme === 'light' ? (
        <MoonStar className="h-4 w-4" />
      ) : (
        <SunMedium className="h-4 w-4" />
      )}
    </Button>
  );
};
