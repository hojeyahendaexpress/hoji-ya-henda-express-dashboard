import { ReactNode } from 'react';

type TableHeaderProps = {
  title: ReactNode;
  actions?: ReactNode;
};

export default function DashboardTableHeader({
  title,
  actions,
}: TableHeaderProps) {
  return (
    <div className='py-5.5 px-3.5 flex justify-between'>
      {title}

      {actions}
    </div>
  );
}
