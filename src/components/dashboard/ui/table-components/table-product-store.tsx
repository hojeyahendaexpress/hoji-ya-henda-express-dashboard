'use client';

import { cn } from '@/lib/utils';

interface TableProductStoreProps {
  value: string;

  className?: string;
}

export function TableProductStore({
  value,

  className,
}: TableProductStoreProps) {
  return (
    <div
      className={cn('bg-[#EBEBFF] px-1 w-43 py-0.1 rounded-[8px]', className)}
    >
      <span className={cn('text-xs text-text-primary leading-5 text-wrap')}>
        {value}
      </span>
    </div>
  );
}
