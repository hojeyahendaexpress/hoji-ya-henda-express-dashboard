import TablePaginationPageNumber from './table-pagination-page-number';

type PaginationItem = number | 'ellipsis';

interface TablePaginationContentProps {
  pages: PaginationItem[];
  currentPage: number;
  onPageChange: (page: number) => void;
}

export default function TablePaginationContent({
  pages,
  currentPage,
  onPageChange,
}: TablePaginationContentProps) {
  return (
    <div className='flex items-center gap-2'>
      {pages.map((page, index) => (
        <TablePaginationPageNumber
          key={`${page}-${index}`}
          page={page}
          active={page === currentPage}
          onClick={page === 'ellipsis' ? undefined : () => onPageChange(page)}
        />
      ))}
    </div>
  );
}
