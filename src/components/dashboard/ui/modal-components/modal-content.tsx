'use client';

import { ReactNode } from 'react';

import { cn } from '@/lib/utils';

import { CloseButton } from './close-button';

interface ModalContentProps {
  onClose: () => void;
  children: ReactNode;
  className?: string;
}

export function ModalContent({
  onClose,
  children,
  className,
}: ModalContentProps) {
  return (
    <div
      className={cn(
        'relative flex max-h-[90vh] min-w-100 max-w-full flex-col overflow-hidden rounded-[12px] bg-white p-8 shadow-xl',
        className
      )}
      onClick={(e) => e.stopPropagation()}
    >
      <CloseButton onClose={onClose} />

      {children}
    </div>
  );
}
