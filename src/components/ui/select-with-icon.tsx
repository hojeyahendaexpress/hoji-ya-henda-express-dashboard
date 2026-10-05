'use client';

import type { SelectRootChangeEventDetails } from '@base-ui/react/select';
import { Select as SelectPrimitive } from '@base-ui/react/select';
import { ArrowDown01Icon } from '@hugeicons-pro/core-stroke-rounded';
import { HugeiconsIcon } from '@hugeicons/react';
import { ReactNode } from 'react';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectValue,
} from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/lib/utils';

export interface SelectWithIconOption {
  label: string;
  value: string;
}

type SelectWithIconProps = {
  leftItem?: ReactNode;
  placeholder?: string;
  options: SelectWithIconOption[];
  value?: string;
  onValueChange?: (
    value: string | null,
    eventDetails: SelectRootChangeEventDetails
  ) => void;
  disabled?: boolean;
  isLoading?: boolean;
  className?: string;
  name?: string;
};

export function SelectWithIcon({
  leftItem,
  placeholder,
  options,
  value,
  onValueChange,
  disabled,
  isLoading = false,
  className,
  name,
}: SelectWithIconProps) {
  return (
    <Select
      name={name}
      items={options}
      value={value || null}
      onValueChange={onValueChange}
      disabled={disabled}
    >
      <SelectPrimitive.Trigger
        className={cn(
          'flex h-13 w-full items-center gap-2 rounded-lg',
          'border border-border bg-input px-3',
          'text-sm text-foreground',
          'transition-colors outline-none select-none',
          'focus-visible:border-primary focus-visible:ring focus-visible:ring-primary-light',
          'disabled:cursor-not-allowed disabled:opacity-50',
          'data-placeholder:*:data-[slot=select-value]:text-text-secondary',
          className
        )}
      >
        {leftItem && (
          <span className='flex shrink-0 items-center text-icon'>
            {leftItem}
          </span>
        )}

        <SelectValue placeholder={placeholder} className='flex-1 text-left' />

        <SelectPrimitive.Icon className='flex shrink-0 items-center text-icon'>
          {isLoading ? (
            <Spinner size={18} />
          ) : (
            <HugeiconsIcon
              icon={ArrowDown01Icon}
              size={20}
              color='currentColor'
              strokeWidth={1.5}
            />
          )}
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>

      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
