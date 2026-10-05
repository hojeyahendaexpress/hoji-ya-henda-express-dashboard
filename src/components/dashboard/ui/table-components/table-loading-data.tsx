import { Spinner } from '@/components/ui/spinner';
import { TableCell, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';

interface TableLoadingDataProps {
  colSpan: number;
  height?: number;
  className?: string;
}

export default function TableLoadingData({
  colSpan,
  height = 400,
  className,
}: TableLoadingDataProps) {
  return (
    <TableRow className='hover:bg-transparent'>
      <TableCell colSpan={colSpan} className='p-0!'>
        <div
          className={cn('flex w-full items-center justify-center', className)}
          style={{ height }}
        >
          <Spinner color='#a4bad9' />
        </div>
      </TableCell>
    </TableRow>
  );
}
