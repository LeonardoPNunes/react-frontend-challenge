import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { storageKeys } from '@/shared/lib/storage';

type AuthUser = {
  email: string;
};

type AuthState = {
  token: string | null;
  user: AuthUser | null;
  login: (email: string) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
};

const createToken = (email: string) => {
  return `libris-token-${btoa(`${email}:${Date.now()}`)}`;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      login: (email) =>
        set({
          token: createToken(email),
          user: { email },
        }),
      logout: () =>
        set({
          token: null,
          user: null,
        }),
      isAuthenticated: () => Boolean(get().token),
    }),
    {
      name: storageKeys.auth,
    },
  ),
);
