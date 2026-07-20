'use client';

import { cn } from '@/lib/utils';

interface TableDateTimeProps {
  date: Date | string;
  className?: string;
}

export function TableDateTime({ date, className }: TableDateTimeProps) {
  const parsedDate = typeof date === 'string' ? new Date(date) : date;

  if (isNaN(parsedDate.getTime())) {
    return (
      <span className={cn('text-sm text-muted-foreground', className)}>—</span>
    );
  }

  const dateLabel = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  }).format(parsedDate);

  const timeLabel = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
    .format(parsedDate)
    .toLowerCase();

  return (
    <div className={cn('flex flex-col', className)}>
      <span className='text-xs text-text-primary font-medium leading-6'>
        {dateLabel}
      </span>
      <span className='text-xs text-text-secondary'>{timeLabel}</span>
    </div>
  );
}
