'use client';

import { ReactNode } from 'react';

interface ModalScrollbarProps {
  children: ReactNode;
}

export default function ModalScrollbar({ children }: ModalScrollbarProps) {
  return (
    <div className='modal-scrollbar min-h-0 flex-1 overflow-y-auto pr-2'>
      {children}

      <style>{`
        .modal-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #7476ed66 #eff6ff;
        }

        .modal-scrollbar::-webkit-scrollbar {
          width: 8px;
        }

        .modal-scrollbar::-webkit-scrollbar-track {
          background: #EFF6FF;
        }

        .modal-scrollbar::-webkit-scrollbar-thumb {
          background-color: #7476ed66;
          border-radius: 9999px;
        }

        .modal-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: #7476ed;
        }
      `}</style>
    </div>
  );
}
