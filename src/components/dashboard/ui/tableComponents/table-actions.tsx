import { ReactNode } from 'react';

type TableActionsProps = {
  children: ReactNode;
};

export default function TableActions({ children }: TableActionsProps) {
  return <div className='flex items-center gap-3'>{children}</div>;
}
