'use client';

import { ToastProvider } from '@/providers/toast-provider';
import { setupInterceptors } from '@/services/api/interceptors';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

setupInterceptors();

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>{children}</ToastProvider>
    </QueryClientProvider>
  );
}
