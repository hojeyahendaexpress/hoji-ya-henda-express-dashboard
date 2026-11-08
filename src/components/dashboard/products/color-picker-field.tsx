'use client';

import { Cancel01Icon } from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';
import { useState } from 'react';

import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

interface ColorPickerFieldProps {
  value: string[];
  onChange: (colors: string[]) => void;
}

export function ColorPickerField({
  value,
  onChange,
}: ColorPickerFieldProps) {
  const [pending, setPending] = useState('#7476ed');

  function addColor() {
    const color = pending.toLowerCase();
    if (value.includes(color)) return;
    onChange([...value, color]);
  }

  function removeColor(color: string) {
    onChange(value.filter((item) => item !== color));
  }

  return (
    <div className='flex min-h-32 flex-col gap-4 rounded-lg border border-border bg-input p-4'>
      <div className='flex items-center gap-3'>
        <label
          className='relative size-10 cursor-pointer overflow-hidden rounded-xl border border-border'
          style={{ backgroundColor: pending }}
        >
          <input
            type='color'
            value={pending}
            onChange={(event) => setPending(event.target.value)}
            className='absolute inset-0 size-full cursor-pointer opacity-0'
            aria-label='Escolher cor'
          />
        </label>

        <span className='text-sm uppercase text-text-secondary'>
          {pending}
        </span>

        <Button
          type='button'
          onClick={addColor}
          variant={'tertiary'}
          size={'sm'}
          className='ml-auto '
        >
          Adicionar cor
        </Button>
      </div>

      {value.length > 0 && (
        <div className='flex flex-wrap gap-3'>
          {value.map((color) => (
            <div key={color} className='group relative'>
              <span
                className={cn(
                  'block size-10 rounded-xl border border-border'
                )}
                style={{ backgroundColor: color }}
                title={color}
              />
              <button
                type='button'
                onClick={() => removeColor(color)}
                className='absolute -right-1 -top-1 hidden size-4 items-center justify-center rounded-full bg-foreground text-background group-hover:flex'
                aria-label={`Remover cor ${color}`}
              >
                <HugeiconsIcon
                  icon={Cancel01Icon}
                  size={10}
                  color='currentColor'
                />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
