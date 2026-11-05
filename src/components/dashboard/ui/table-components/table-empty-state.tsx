import { SearchRemoveIcon } from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';

import { TableCell, TableRow } from '@/components/ui/table';

interface TableEmptyStateProps {
  colSpan: number;
  title?: string;
  description?: string;
}

export default function TableEmptyState({
  colSpan,
  title = 'Nenhum item encontrado',
  description = 'Tente ajustar a pesquisa ou os filtros.',
}: TableEmptyStateProps) {
  return (
    <TableRow className='hover:bg-transparent'>
      <TableCell colSpan={colSpan} className='p-0!'>
        <div className='flex min-h-64 w-full flex-col items-center justify-center px-6 py-10 text-center'>
          <div className='mb-4 flex size-14 items-center justify-center rounded-full bg-[#F0F3F9] text-[#A4BAD9]'>
            <HugeiconsIcon icon={SearchRemoveIcon} size={28} />
          </div>
          <p className='text-sm font-semibold text-text-primary'>{title}</p>
          <p className='mt-1 max-w-sm text-xs text-text-secondary'>
            {description}
          </p>
        </div>
      </TableCell>
    </TableRow>
  );
}
