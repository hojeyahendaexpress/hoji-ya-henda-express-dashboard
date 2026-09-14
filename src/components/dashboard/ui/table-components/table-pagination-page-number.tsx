import { cn } from '@/lib/utils';

interface TablePaginationPageNumberProps {
  page: number | 'ellipsis';
  active?: boolean;
  onClick?: () => void;
}

export default function TablePaginationPageNumber({
  page,
  active,
  onClick,
}: TablePaginationPageNumberProps) {
  if (page === 'ellipsis') {
    return (
      <div className='w-5.5 h-5.5 rounded-full flex items-center justify-center'>
        <span className='leading-0 text-state-500 font-medium text-sm'>
          ...
        </span>
      </div>
    );
  }

  return (
    <button
      type='button'
      onClick={onClick}
      className={cn(
        'w-5.5 h-5.5 rounded-full flex items-center justify-center transition-colors',
        active && 'bg-[#7476ED66]'
      )}
    >
      <span
        className={cn(
          'leading-0 text-sm',
          active ? 'text-white' : 'text-state-500 font-medium'
        )}
      >
        {page}
      </span>
    </button>
  );
}
