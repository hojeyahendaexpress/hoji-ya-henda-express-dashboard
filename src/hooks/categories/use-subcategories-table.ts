import usePagination from '@/hooks/table/use-pagination';
import useTableSelect from '@/hooks/table/use-table-select';
import { toStringOrNull } from '@/lib/utils/to-string-or-null';
import { useProductCategoryControllerFind } from '@/services/generated/api';
import { useMemo, useState } from 'react';

const PAGE_SIZE = 10;

export function useSubcategoriesTable() {
  const [page, setPage] = useState(1);

  const { data, isLoading } = useProductCategoryControllerFind({
    page: 1,
    limit: 100,
  });

  const categories = useMemo(
    () => data?.categories ?? [],
    [data?.categories]
  );

  const subcategories = useMemo(
    () =>
      categories.filter((category) =>
        toStringOrNull(category.parentId)
      ),
    [categories]
  );

  const totalPages = Math.max(
    1,
    Math.ceil(subcategories.length / PAGE_SIZE)
  );

  const rows = useMemo(
    () =>
      subcategories.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [subcategories, page]
  );

  const { allSelected, toggleAll, toggleRow, selected } =
    useTableSelect(rows.map((category) => category.id));

  const pagination = usePagination({ totalPages });

  const changePage = (nextPage: number) => {
    setPage(nextPage);
    pagination.goToPage(nextPage);
  };

  const getParentName = () => ' ';

  return {
    rows,
    total: subcategories.length,
    isLoading,
    page,
    totalPages,
    pages: pagination.pages,
    changePage,
    getParentName,
    allSelected,
    toggleAll,
    toggleRow,
    selected,
  };
}
