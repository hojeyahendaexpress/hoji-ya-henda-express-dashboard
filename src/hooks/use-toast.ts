import { ToastContext } from '@/contexts/toast-context';
import { useContext } from 'react';

export function useToast() {
  const ctx = useContext(ToastContext);

  if (!ctx) {
    throw new Error('useToast deve ser usado dentro de um ToastProvider');
  }

  return ctx;
}
