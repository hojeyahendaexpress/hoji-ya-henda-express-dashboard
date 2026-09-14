import TablePaginationButton from './table-pagination-button';
import TablePaginationContent from './table-pagination-content';

type PaginationItem = number | 'ellipsis';

interface TablePaginationProps {
  pages: PaginationItem[];
  currentPage: number;
  canGoPrev: boolean;
  canGoNext: boolean;
  onPageChange: (page: number) => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function TablePagination({
  pages,
  currentPage,
  canGoPrev,
  canGoNext,
  onPageChange,
  onPrev,
  onNext,
}: TablePaginationProps) {
  return (
    <div className='w-full p-3'>
      <div className='m-auto w-fit flex items-center gap-4'>
        <TablePaginationButton
          icon='/dashboard/right-icon.svg'
          alt='right-icon'
          onClick={onPrev}
          disabled={!canGoPrev}
        />

        <TablePaginationContent
          pages={pages}
          currentPage={currentPage}
          onPageChange={onPageChange}
        />

        <TablePaginationButton
          icon='/dashboard/left-icon.svg'
          alt='left-icon'
          onClick={onNext}
          disabled={!canGoNext}
        />
      </div>
    </div>
  );
}
