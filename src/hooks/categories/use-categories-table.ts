import usePagination from '@/hooks/table/use-pagination';
import useTableSelect from '@/hooks/table/use-table-select';
import { useProductCategoryControllerFindCategories } from '@/services/generated/api';
import { useMemo, useState } from 'react';

const PAGE_SIZE = 10;

export function useCategoriesTable() {
  const [page, setPage] = useState(1);

  const { data, isLoading } =
    useProductCategoryControllerFindCategories({
      page,
      limit: PAGE_SIZE,
    });

  const rows = useMemo(
    () => data?.categories ?? [],
    [data?.categories]
  );
  const totalPages = Math.max(data?.totalPages ?? 1, 1);

  const { allSelected, toggleAll, toggleRow, selected } =
    useTableSelect(rows.map((category) => category.id));

  const pagination = usePagination({ totalPages, initialPage: page });

  const changePage = (nextPage: number) => {
    setPage(nextPage);
    pagination.goToPage(nextPage);
  };

  return {
    rows,
    total: data?.total ?? 0,
    isLoading,
    page,
    totalPages,
    pages: pagination.pages,
    changePage,
    allSelected,
    toggleAll,
    toggleRow,
    selected,
  };
}
