'use client';
import { useSidebar } from './useSidebar';

interface SidebarTriggerProps {
  className?: string;
}

export function SidebarTrigger({ className = '' }: SidebarTriggerProps) {
  const { toggle, isOpen, isMobile, isMobileOpen } = useSidebar();
  const expanded = isMobile ? isMobileOpen : isOpen;

  return (
    <button
      type='button'
      onClick={toggle}
      aria-label={expanded ? 'Recolher menu lateral' : 'Expandir menu lateral'}
      aria-expanded={expanded}
      className={`
        flex h-8 w-8 shrink-0 items-center justify-center rounded-md
        text-neutral-500 transition-colors
        hover:bg-neutral-100 hover:text-neutral-900
        dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white
        ${className}
      `}
    >
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='18'
        height='18'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
        className={`transition-transform duration-300 ${expanded ? '' : 'rotate-180'}`}
      >
        <rect width='18' height='18' x='3' y='3' rx='2' />
        <path d='M9 3v18' />
      </svg>
    </button>
  );
}
