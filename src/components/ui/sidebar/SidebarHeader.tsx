'use client';
import React from 'react';
import { useSidebar } from './useSidebar';

interface SidebarHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export function SidebarHeader({
  children,
  className = '',
}: SidebarHeaderProps) {
  const { isOpen, isMobile } = useSidebar();
  const collapsed = !isMobile && !isOpen;

  return (
    <div
      className={`
        flex  shrink-0 items-center
        px-4 dark:border-neutral-800
        ${collapsed ? 'justify-center px-2' : 'justify-between'}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
