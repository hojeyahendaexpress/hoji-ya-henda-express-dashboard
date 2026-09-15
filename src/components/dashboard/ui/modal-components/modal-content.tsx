'use client';

import { cn } from '@/lib/utils';
import { ReactNode } from 'react';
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
        'relative min-w-100 max-w-full bg-white p-8 shadow-xl rounded-[12px]',
        className
      )}
      onClick={(e) => e.stopPropagation()}
    >
      <CloseButton onClose={onClose} />
      {children}
    </div>
  );
}
