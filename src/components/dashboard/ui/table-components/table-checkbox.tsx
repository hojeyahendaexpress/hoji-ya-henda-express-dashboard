'use client';

import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';

interface TableCheckboxProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  className?: string;
  'aria-label'?: string;
}

export function TableCheckbox({
  checked,
  onCheckedChange,
  className,
  ...props
}: TableCheckboxProps) {
  return (
    <Checkbox
      checked={checked}
      onCheckedChange={(value) => onCheckedChange(value === true)}
      className={cn(className)}
      aria-label={props['aria-label'] ?? 'Selecionar linha'}
    />
  );
}
