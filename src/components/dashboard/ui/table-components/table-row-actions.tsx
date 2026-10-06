'use client';

import { MoreHorizontalCircle01Icon } from '@hugeicons-pro/core-stroke-standard';
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';
import type { ReactNode } from 'react';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';

interface TableRowActionsProps {
  children: ReactNode;
  contentClassName?: string;
}

export function TableRowActions({
  children,
  contentClassName,
}: TableRowActionsProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <button
            type='button'
            aria-label='Ações'
            className='flex size-7.5 items-center justify-center rounded-full border border-[#D7DFE9] bg-[#F9FAFB] hover:cursor-pointer'
          >
            <HugeiconsIcon
              icon={MoreHorizontalCircle01Icon}
              size={18}
              color='#A4BAD9'
              strokeWidth={1.4}
            />
          </button>
        }
      />
      <DropdownMenuContent className={contentClassName}>
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

interface TableRowActionItemProps {
  label?: string;
  icon?: IconSvgElement;
  iconColor?: string;
  iconSize?: number;
  variant?: 'default' | 'destructive';
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  children?: ReactNode;
}

interface TableRowActionSwitchProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  icon?: IconSvgElement;
  disabled?: boolean;
  className?: string;
}

export function TableRowActionSwitch({
  label,
  checked,
  onChange,
  icon,
  disabled,
  className,
}: TableRowActionSwitchProps) {
  return (
    <DropdownMenuItem
      onClick={(event) => event.preventDefault()}
      disabled={disabled}
      className={cn('flex items-center justify-between gap-4', className)}
    >
      <span className='flex items-center gap-1.5'>
        {icon && <HugeiconsIcon icon={icon} size={20} color='#A4BAD9' />}
        {label}
      </span>
      <Switch
        checked={checked}
        onCheckedChange={onChange}
        disabled={disabled}
        aria-label={label}
        onClick={(event) => event.stopPropagation()}
      />
    </DropdownMenuItem>
  );
}

export function TableRowActionItem({
  label,
  icon,
  iconColor,
  iconSize = 20,
  variant = 'default',
  onClick,
  disabled,
  className,
  children,
}: TableRowActionItemProps) {
  const color =
    iconColor ?? (variant === 'destructive' ? '#FF383C' : '#A4BAD9');

  return (
    <DropdownMenuItem
      variant={variant}
      onClick={onClick}
      disabled={disabled}
      className={cn(className)}
    >
      {children ?? (
        <>
          {icon && <HugeiconsIcon icon={icon} size={iconSize} color={color} />}
          {label}
        </>
      )}
    </DropdownMenuItem>
  );
}

export const TableRowActionGroup = DropdownMenuGroup;
export const TableRowActionSeparator = DropdownMenuSeparator;
