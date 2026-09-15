import { ToastInput } from '@/components/ui/toast';
import { createContext } from 'react';

interface ToastContextType {
  show: (toast: ToastInput) => void;
  hide: (id: string) => void;
  clear: () => void;
}

export const ToastContext = createContext<ToastContextType | null>(null);
