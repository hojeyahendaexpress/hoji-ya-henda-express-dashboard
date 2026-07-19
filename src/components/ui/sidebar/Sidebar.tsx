'use client';

import React from 'react';
import { useSidebar } from './useSidebar';

interface SidebarProps {
  children: React.ReactNode;
  className?: string;
}

export function Sidebar({ children, className = '' }: SidebarProps) {
  const { isOpen, isMobile, isMobileOpen, setMobileOpen } = useSidebar();

  if (isMobile) {
    return (
      <>
        {isMobileOpen && (
          <div
            className='fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity'
            onClick={() => setMobileOpen(false)}
            aria-hidden='true'
          />
        )}
        <aside
          className={`
            fixed inset-y-0 left-0 z-50 flex h-full w-72 flex-col
            border-r border-neutral-200 bg-white
            transition-transform duration-300 ease-in-out
            ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
            ${className}
          `}
        >
          {children}
        </aside>
      </>
    );
  }

  return (
    <aside
      className={`
        sticky top-0 flex h-screen flex-col bg-white transition-all duration-300 ease-in-out
        ${isOpen ? 'w-66' : 'w-16'}
        ${className}
      `}
    >
      {children}
    </aside>
  );
}
