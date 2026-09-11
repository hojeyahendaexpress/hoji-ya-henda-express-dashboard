import { ReactNode } from 'react';

type TableContainerProps = {
  children: ReactNode;
};

export default function TableContainer({ children }: TableContainerProps) {
  return (
    <div className='overflow-x-auto rounded-[12px] w-full! bg-background  border border-border'>
      {children}
    </div>
  );
}
