'use client';

import { cn } from '@/lib/utils';

export const PRODUCT_SIZES = [
  'S',
  'M',
  'L',
  'XL',
  'XXL',
  'XXXL',
] as const;

interface SizeSelectorProps {
  value: string[];
  onChange: (sizes: string[]) => void;
  options?: readonly string[];
}

export function SizeSelector({
  value,
  onChange,
  options = PRODUCT_SIZES,
}: SizeSelectorProps) {
  function toggle(size: string) {
    onChange(
      value.includes(size)
        ? value.filter((item) => item !== size)
        : [...value, size]
    );
  }

  return (
    <div className='flex min-h-32 flex-wrap items-center justify-center gap-3 rounded-lg border border-border bg-input p-4'>
      {options.map((size) => {
        const isSelected = value.includes(size);

        return (
          <button
            key={size}
            type='button'
            onClick={() => toggle(size)}
            aria-pressed={isSelected}
            className={cn(
              'min-w-14 rounded-full border bg-[#EAF0FF] px-4 py-2 text-sm font-semibold transition-colors',
              isSelected
                ? 'border-primary shadow-sm'
                : 'border-transparent  text-foreground hover:border-primary'
            )}
          >
            {size}
          </button>
        );
      })}
    </div>
  );
}
