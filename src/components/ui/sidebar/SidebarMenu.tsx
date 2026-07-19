'use client';
import React from 'react';

interface SidebarMenuProps {
  children: React.ReactNode;
  className?: string;
}

export function SidebarMenu({ children, className = '' }: SidebarMenuProps) {
  return (
    <ul className={`flex flex-col  gap-1 ${className}`} role='menu'>
      {children}
    </ul>
  );
}
