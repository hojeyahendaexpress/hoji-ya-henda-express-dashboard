'use client';

import React from 'react';

interface SidebarContentProps {
  children: React.ReactNode;
  className?: string;
}

export function SidebarContent({
  children,
  className = '',
}: SidebarContentProps) {
  return (
    <div
      className={`
        flex-1 overflow-y-auto overflow-x-hidden py-2 
        scrollbar-thin scrollbar-thumb-icon scrollbar-track-transparent
     
        ${className}
      `}
    >
      {children}
    </div>
  );
}
