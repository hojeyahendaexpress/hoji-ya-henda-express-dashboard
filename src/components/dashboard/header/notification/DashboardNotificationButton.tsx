'use client';

import { HugeiconsIcon } from '@hugeicons/react';

import { cn } from '@/lib/utils';
import { Notification01Icon } from '@hugeicons-pro/core-solid-rounded';

interface DashboardNotificationButtonProps {
  count?: number;
  className?: string;
  onClick?: () => void;
}

export function DashboardNotificationButton({
  count = 0,
  className,
  onClick,
}: DashboardNotificationButtonProps) {
  return (
    <button
      type='button'
      onClick={onClick}
      className={cn(
        'relative flex size-10.5 items-center justify-center rounded-full border border-border bg-input text-icon transition-colors hover:bg-accent hover:text-accent-foreground',
        className
      )}
    >
      <HugeiconsIcon icon={Notification01Icon} size={22} />

      {count > 0 && (
        <span className='absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-destructive text-[10px] font-semibold text-white'>
          {count > 99 ? '99+' : count}
        </span>
      )}
    </button>
  );
}
