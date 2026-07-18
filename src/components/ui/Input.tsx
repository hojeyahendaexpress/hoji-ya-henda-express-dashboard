import { cn } from '@/lib/utils';
import { cva } from 'class-variance-authority';
import { ComponentProps, ReactNode } from 'react';

const inputVariants = cva(
  [
    'flex h-[52px] w-full items-center gap-2 rounded-lg',
    'border border-border bg-input px-3',
    'transition-colors',
    'focus-within:border-primary',
    'focus-within:ring focus-within:ring-primary-light',
  ].join(' ')
);

type InputProps = ComponentProps<'input'> & {
  leftItem?: ReactNode;
  rightItem?: ReactNode;
};

export function Input({
  className,
  leftItem,
  rightItem,
  ...props
}: InputProps) {
  return (
    <div className={cn(inputVariants(), className)}>
      {leftItem && (
        <span className='flex shrink-0 items-center text-icon'>{leftItem}</span>
      )}

      <input
        className='flex-1 bg-transparent text-sm text-foreground placeholder:text-text-secondary outline-none'
        {...props}
      />

      {rightItem && (
        <span className='flex shrink-0 items-center text-icon'>
          {rightItem}
        </span>
      )}
    </div>
  );
}
