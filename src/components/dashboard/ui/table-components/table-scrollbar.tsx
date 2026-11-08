'use client';

import { ReactNode } from 'react';

interface TableScrollbarProps {
  children: ReactNode;
}

export default function TableScrollbar({
  children,
}: TableScrollbarProps) {
  return (
    <div className='table-scrollbar w-full overflow-x-auto'>
      {children}

      <style>{`
        .table-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #7476ed66 #eff6ff;
        }
        .table-scrollbar::-webkit-scrollbar {
          height: 8px;
        }
        .table-scrollbar::-webkit-scrollbar-track {
          background: #EFF6FF;
        }
        .table-scrollbar::-webkit-scrollbar-thumb {
          background-color: #7476ed66;
          border-radius: 9999px;
        }
        .table-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: #7476ed;
        }
      `}</style>
    </div>
  );
}
