import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type AuthState = {
  accessToken: string | null;
  isAuthenticated: boolean;

  setAuth: (data: { accessToken: string }) => void;
  clearAuth: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      isAuthenticated: false,

      setAuth: ({ accessToken }) =>
        set({
          accessToken,
          isAuthenticated: true,
        }),

      clearAuth: () =>
        set({
          accessToken: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: 'auth-storage',
    }
  )
);
