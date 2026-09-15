import { ReactNode } from 'react';

interface ModalContentProps {
  children: ReactNode;
}

export function ModalContent({ children }: ModalContentProps) {
  return (
    <div className='components rounded-[18px] bg-white w-full min-h-dvh mt-10 p-5'>
      {children}
    </div>
  );
}
