'use client';

import { ToastInput, ToastItem } from '@/components/ui/toast';
import { ToastContext } from '@/contexts/toast-context';
import { AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';

export interface Toast extends ToastInput {
  id: string;
}

export function ToastProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastId = useRef(0);

  const show = (toast: ToastInput) => {
    const id = String(++toastId.current);

    const newToast: Toast = {
      id,
      duration: 5000,
      type: 'info',
      ...toast,
    };

    setToasts((prev) => [...prev, newToast]);

    const duration = newToast.duration ?? 5000;

    if (duration !== 0) {
      setTimeout(() => {
        hide(id);
      }, duration);
    }
  };

  const hide = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  const clear = () => setToasts([]);

  return (
    <ToastContext.Provider value={{ show, hide, clear }}>
      {children}

      <div className='pointer-events-none fixed top-12 right-0 left-0 z-999999 mx-auto flex max-w-sm flex-col gap-2 px-4'>
        <AnimatePresence>
          {toasts.map((toast) => (
            <ToastItem
              key={toast.id}
              toast={toast}
              onClose={() => hide(toast.id)}
            />
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
