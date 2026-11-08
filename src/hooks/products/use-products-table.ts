'use client';

import usePagination from '@/hooks/table/use-pagination';
import useTableSelect from '@/hooks/table/use-table-select';
import { useDebouncedSearch } from '@/hooks/table/use-debounced-search';
import { useProductControllerFindForAdmin } from '@/services/generated/api';
import { useMemo, useState } from 'react';

const PAGE_SIZE = 10;

export function useProductsTable() {
  const [page, setPage] = useState(1);
  const {
    value: query,
    setValue: setQuery,
    debouncedValue: searchQuery,
  } = useDebouncedSearch();
  const [status, setStatus] = useState('all');

  const { data, isLoading } = useProductControllerFindForAdmin({
    page,
    limit: PAGE_SIZE,
    name: searchQuery || undefined,
    isActive: status === 'all' ? undefined : status === 'active',
  });
  const rows = useMemo(() => data?.products ?? [], [data?.products]);
  const totalPages = Math.max(data?.totalPages ?? 1, 1);
  const { allSelected, toggleAll, toggleRow, selected } = useTableSelect(rows.map((product) => product.id));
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
    query,
    setQuery: (value: string) => {
      setQuery(value);
      changePage(1);
    },
    status,
    setStatus: (value: string) => { setStatus(value); changePage(1); },
    allSelected,
    toggleAll,
    toggleRow,
    selected,
  };
}
