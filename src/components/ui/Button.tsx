import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import { ComponentProps } from 'react';
import { Spinner } from './spinner';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-xl font-semibold transition-colors disabled:pointer-events-none disabled:opacity-60 hover:cursor-pointer',
  {
    variants: {
      variant: {
        primary: 'shadow-primary bg-primary-gradient text-white',
        secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
        outline: 'border border-primary hover:bg-primary/10 text-primary',
        tertiary: 'btn-tertiary rounded-[12px]',
      },
      size: {
        sm: 'h-[36px] px-3 text-sm rounded-[8px] font-medium',
        md: 'h-[52px] px-10 text-sm',
        lg: 'h-12 px-6 text-lg',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);
const spinnerSizes = { sm: 18, md: 22, lg: 24 } as const;
type ButtonProps = ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & { isLoading?: boolean };

export function Button({
  variant,
  size,
  className,
  children,
  isLoading = false,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <Spinner size={spinnerSizes[size ?? 'md']} color='currentColor' />
      ) : (
        children
      )}
    </button>
  );
}
