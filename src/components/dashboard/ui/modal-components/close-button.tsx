'use client';

import { Cancel01Icon } from '@hugeicons-pro/core-stroke-rounded';

import { cn } from '@/lib/utils';
import { HugeiconsIcon } from '@hugeicons/react';

interface CloseButtonProps {
  onClose: () => void;
  className?: string;
}

export function CloseButton({ onClose, className }: CloseButtonProps) {
  return (
    <button
      type='button'
      onClick={onClose}
      className={cn(
        'absolute right-4 top-4 rounded-full text-muted-foreground transition-colors hover:text-foreground',
        className
      )}
    >
      <HugeiconsIcon
        icon={Cancel01Icon}
        size={20}
        color='currentColor'
        strokeWidth={1.5}
      />
    </button>
  );
}
