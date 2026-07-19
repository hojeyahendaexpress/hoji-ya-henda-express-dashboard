'use client';

import React from 'react';
import { useSidebar } from './useSidebar';

interface SidebarGroupProps {
  children: React.ReactNode;
  label?: string;
  className?: string;
}

export function SidebarGroup({
  children,
  label,
  className = '',
}: SidebarGroupProps) {
  const { isOpen, isMobile } = useSidebar();
  const collapsed = !isMobile && !isOpen;

  return (
    <div className={`mb-4  ${className}`}>
      {label && !collapsed && (
        <p className='mb-8 px-5 text-sm font-semibold text-icon tracking-wider'>
          {label}
        </p>
      )}
      <div className='flex flex-col gap-1 '>{children}</div>
    </div>
  );
}
