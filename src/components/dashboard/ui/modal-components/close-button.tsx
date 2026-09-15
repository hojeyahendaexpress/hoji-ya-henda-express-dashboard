'use client';

import { Cancel01Icon } from '@hugeicons-pro/core-solid-rounded';

import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { HugeiconsIcon } from '@hugeicons/react';

interface CloseButtonProps {
  onClose: () => void;
  className?: string;
}

export function CloseButton({ onClose, className }: CloseButtonProps) {
  return (
    <Button
      type='button'
      variant='outline'
      size='sm'
      onClick={onClose}
      className={cn(
        'absolute right-4 top-4 h-8 w-8 rounded-full text-muted-foreground transition-colors hover:bg-black/5 hover:text-foreground',
        className
      )}
    >
      <HugeiconsIcon
        icon={Cancel01Icon}
        size={36}
        color='currentColor'
        strokeWidth={1.5}
      />
    </Button>
  );
}
