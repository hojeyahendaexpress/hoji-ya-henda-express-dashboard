'use client';

import { cn } from '@/lib/utils';
import { ReactNode, useState } from 'react';
import { createPortal } from 'react-dom';
import { ModalContent } from './modal-content';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  className?: string;
}

function ModalRoot({ isOpen, onClose, children, className }: ModalProps) {
  const [mounted, setMounted] = useState(isOpen);
  if (!isOpen && !mounted) {
    return null;
  }
  return createPortal(
    <div
      onClick={onClose}
      className={cn(
        'fixed inset-0 z-50 flex items-center justify-center',
        'bg-[#00000033]',
        isOpen ? 'animate-in fade-in' : 'animate-out fade-out',
        className
      )}
      onAnimationEnd={(event) => {
        if (!isOpen && event.currentTarget === event.target) {
          setMounted(false);
        }
      }}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className={cn(
          isOpen
            ? 'animate-in fade-in zoom-in-95'
            : 'animate-out fade-out zoom-out-95'
        )}
      >
        {children}
      </div>
    </div>,
    document.body
  );
}
export const Modal = Object.assign(ModalRoot, { Content: ModalContent });
