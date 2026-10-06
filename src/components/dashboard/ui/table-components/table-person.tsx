'use client';

import { TableCircleImage } from './table-circle-image';
import { TableText } from './table-text';

type TablePersonProps = {
  name: string;
  avatar?: string | null;
};

export function TablePerson({ name, avatar }: TablePersonProps) {
  return (
    <div className='flex items-center gap-3'>
      <TableCircleImage src={avatar} alt={name} />
      <TableText value={name} />
    </div>
  );
}
