'use client';

import { cn } from '@/lib/utils';

interface TableColorsProps {
  colors?: string[] | null;
  max?: number;
  emptyLabel?: string;
  className?: string;
}

export function TableColors({
  colors,
  max = 4,
  emptyLabel = 'Não informado',
  className,
}: TableColorsProps) {
  const list = colors ?? [];

  if (list.length === 0) {
    return (
      <span className='text-xs text-text-primary font-medium leading-5'>
        {emptyLabel}
      </span>
    );
  }

  const visible = list.slice(0, max);
  const hidden = list.length - visible.length;

  return (
    <div className={cn('flex items-center', className)}>
      {visible.map((color, index) => (
        <span
          key={`${color}-${index}`}
          title={color}
          aria-label={color}
          style={{ backgroundColor: color }}
          className={cn(
            'size-5 shrink-0 rounded-full border border-black/10 ring-2 ring-white',
            index > 0 && '-ml-1.5'
          )}
        />
      ))}
      {hidden > 0 && (
        <span
          title={list.slice(max).join(', ')}
          className='-ml-1.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-gray-100 text-[10px] font-medium text-text-secondary ring-2 ring-white'
        >
          +{hidden}
        </span>
      )}
    </div>
  );
}
