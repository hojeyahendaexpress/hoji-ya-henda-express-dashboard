'use client';

import { cn } from '@/lib/utils';
import React from 'react';
import { useSidebar } from './useSidebar';

interface SidebarMenuItemProps {
  icon?: React.ReactNode;
  label: string;
  active?: boolean;
  badge?: React.ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
}

export function SidebarMenuItem({
  icon,
  label,
  active = false,
  badge,
  onClick,
  href,
  className = '',
}: SidebarMenuItemProps) {
  const { isOpen, isMobile } = useSidebar();
  const collapsed = !isMobile && !isOpen;

  const Comp = href ? 'a' : 'button';

  return (
    <li role='none'>
      <div className='relative'>
        {active && (
          <div className='w-1 h-13 bg-primary rounded-r-xl absolute'></div>
        )}

        <Comp
          role='menuitem'
          href={href}
          onClick={onClick}
          title={collapsed ? label : undefined}
          className={`
          group relative flex w-full items-center gap-3 px-5 py-3.5
          text-sm font-medium transition-colors
          ${collapsed ? 'justify-center px-2' : ''}
          ${
            active
              ? 'bg-primary/30 text-primary'
              : 'bg-transparent text-text-secondary'
          }
          ${className}
        `}
        >
          {icon && (
            <span
              className={cn(
                'flex h-6 w-6 shrink-0 items-center justify-center',
                active ? '' : 'text-icon'
              )}
            >
              {icon}
            </span>
          )}

          {!collapsed && (
            <span
              className={cn(
                'flex-1 truncate text-left text-sm',
                active ? 'font-semibold' : 'font-normal'
              )}
            >
              {label}
            </span>
          )}

          {!collapsed && badge && (
            <span className='flex h-5 min-w-5 items-center justify-center rounded-full bg-input border border-border px-1.5 text-xs font-semibold text-text-primary '>
              {badge}
            </span>
          )}

          {collapsed && (
            <span
              className='
              pointer-events-none absolute left-full top-1/2 z-50 ml-2 -translate-y-1/2
              whitespace-nowrap rounded-md bg-neutral-900 px-2 py-1 text-xs text-white
              opacity-0 shadow-lg transition-opacity duration-150
              group-hover:opacity-100
           
            '
            >
              {label}
            </span>
          )}
        </Comp>
      </div>
    </li>
  );
}
