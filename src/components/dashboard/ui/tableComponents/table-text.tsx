'use client';

import { cn } from '@/lib/utils';

interface TableTextProps {
  value: string;
  secondaryValue?: string;
  bold?: boolean;
  className?: string;
  primaryTextClassName?: string;
}

export function TableText({
  value,
  secondaryValue,
  className,
  primaryTextClassName,
}: TableTextProps) {
  return (
    <div className={cn('flex flex-col', className)}>
      <span
        className={cn(
          'text-xs text-text-primary font-medium leading-5',
          primaryTextClassName
        )}
      >
        {value}
      </span>
      {secondaryValue && (
        <span className='text-xs text-text-secondary'>{secondaryValue}</span>
      )}
    </div>
  );
}
