import { cn } from '@/lib/utils';
import { ComponentProps } from 'react';

type TextareaProps = ComponentProps<'textarea'>;

export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      data-slot='textarea'
      className={cn(
        [
          'flex  w-full resize-y rounded-lg',
          'border border-border bg-input px-3 py-3',
          'text-sm text-foreground placeholder:text-text-secondary',
          'transition-colors outline-none',
          'focus:border-primary',
          'focus:ring focus:ring-primary-light',
          'disabled:cursor-not-allowed disabled:opacity-50',
        ].join(' '),
        className
      )}
      {...props}
    />
  );
}
