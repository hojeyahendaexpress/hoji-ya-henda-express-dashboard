'use client';

import { useRouter } from 'next/navigation';

import { useAuthStore } from '@/store/auth/auth-store';

export function useAuth() {
  const router = useRouter();

  const accessToken = useAuthStore((state) => state.accessToken);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  const logout = async (redirectTo: string = '/login') => {
    try {
    } finally {
      clearAuth();
      router.replace(redirectTo);
    }
  };

  return {
    accessToken,
    isAuthenticated,

    logout,
  };
}
