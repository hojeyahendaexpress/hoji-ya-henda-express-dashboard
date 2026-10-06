'use client';

import { AlertContext } from '@/providers/alert-provider';
import { AlertContextValue } from '@/types/alert';
import { useContext } from 'react';

export function useAlert(): AlertContextValue {
  const ctx = useContext(AlertContext);
  if (!ctx) {
    throw new Error('useAlert deve ser usado dentro de <AlertProvider>');
  }
  return ctx;
}
