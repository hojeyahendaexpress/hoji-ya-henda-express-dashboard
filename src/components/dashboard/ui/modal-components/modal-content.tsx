'use client';

import { ReactNode } from 'react';

import { cn } from '@/lib/utils';

import { CloseButton } from './close-button';

interface ModalContentProps {
  onClose: () => void;
  children: ReactNode;
  showCloseButton?: boolean;
  className?: string;
}

export function ModalContent({
  onClose,
  children,
  className,
  showCloseButton = true,
}: ModalContentProps) {
  return (
    <div
      className={cn(
        'relative flex max-h-[90vh] min-w-100 max-w-full flex-col overflow-hidden  rounded-[12px] bg-white p-8 shadow-xl',
        className
      )}
      onClick={(e) => e.stopPropagation()}
    >
      {showCloseButton && <CloseButton onClose={onClose} />}
      <div className='overflow-y-scroll'> {children}</div>
    </div>
  );
}
