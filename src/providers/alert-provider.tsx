'use client';

import { AlertDialog } from '@/components/dashboard/alert/alert-dialog';
import { Modal } from '@/components/dashboard/ui/modal-components/modal';
import { ModalContent } from '@/components/dashboard/ui/modal-components/modal-content';
import {
  resolveAlertOptions,
  type ResolvedAlert,
} from '@/constants/alert-defaults';
import type {
  AlertConfirmPayload,
  AlertContextValue,
  AlertOptions,
} from '@/types/alert';
import {
  createContext,
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export const AlertContext = createContext<AlertContextValue | null>(null);

interface CurrentAlert {
  id: number;
  config: ResolvedAlert;
}

export function AlertProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState<CurrentAlert | null>(null);

  const close = useCallback(() => setCurrent(null), []);

  const alert = useCallback((options?: AlertOptions) => {
    setCurrent((prev) => ({
      id: (prev?.id ?? 0) + 1,
      config: resolveAlertOptions(options),
    }));
  }, []);

  const handleCancel = useCallback(() => {
    current?.config.cancelAction.onClick?.();
    close();
  }, [current, close]);

  const handleConfirm = useCallback(
    async (payload: AlertConfirmPayload) => {
      if (!current) return;
      await current.config.primaryAction.onClick?.(payload);
      if (current.config.closeOnConfirm) close();
    },
    [current, close]
  );

  const value = useMemo(() => ({ alert, close }), [alert, close]);

  return (
    <AlertContext.Provider value={value}>
      {children}

      <Modal isOpen={!!current} onClose={handleCancel}>
        <ModalContent
          showCloseButton={false}
          className='min-w-176'
          onClose={handleCancel}
        >
          {current && (
            <AlertDialog.Root
              key={current.id}
              onConfirm={handleConfirm}
              onCancel={handleCancel}
            >
              <AlertDialog.Illustration type={current.config.illustration} />
              <AlertDialog.Title>{current.config.title}</AlertDialog.Title>
              <AlertDialog.Description>
                {current.config.description}
              </AlertDialog.Description>

              {current.config.reason && (
                <AlertDialog.ReasonField {...current.config.reason} />
              )}

              <AlertDialog.Actions
                primaryLabel={current.config.primaryAction.label}
                primaryVariant={current.config.primaryAction.variant}
                cancelLabel={current.config.cancelAction.label}
              />
            </AlertDialog.Root>
          )}
        </ModalContent>
      </Modal>
    </AlertContext.Provider>
  );
}
