import { cn } from '@/lib/utils';

interface TableCategoryIconProps {
  value?: string | null;
  size?: number;
  className?: string;
}

export function TableCategoryIcon({
  value,
  size = 24,
  className,
}: TableCategoryIconProps) {
  if (!value) {
    return (
      <span
        aria-hidden
        className={cn('inline-block rounded bg-input', className)}
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <i
      aria-hidden
      className={cn(value, className)}
      style={{ fontSize: size, lineHeight: 1 }}
    />
  );
}
