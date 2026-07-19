'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { SidebarContext, SidebarContextValue } from './useSidebar';

interface SidebarProviderProps {
  children: React.ReactNode;

  defaultOpen?: boolean;

  mobileBreakpoint?: number;
}

export function SidebarProvider({
  children,
  defaultOpen = true,
  mobileBreakpoint = 768,
}: SidebarProviderProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [isMobile, setIsMobile] = useState(false);
  const [isMobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < mobileBreakpoint);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [mobileBreakpoint]);

  const toggle = useCallback(() => {
    if (isMobile) {
      setMobileOpen((prev) => !prev);
    } else {
      setIsOpen((prev) => !prev);
    }
  }, [isMobile]);

  const setOpen = useCallback((open: boolean) => {
    setIsOpen(open);
  }, []);

  const value = useMemo<SidebarContextValue>(
    () => ({
      isOpen,
      toggle,
      setOpen,
      isMobile,
      isMobileOpen,
      setMobileOpen,
    }),
    [isOpen, toggle, setOpen, isMobile, isMobileOpen]
  );

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  );
}
