import { useEffect } from 'react';

import { useThemeStore } from '@/shared/theme/theme-store';

export const ThemeSync = () => {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return null;
};
