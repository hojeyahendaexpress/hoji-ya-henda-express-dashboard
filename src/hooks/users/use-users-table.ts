'use client';

import usePagination from '@/hooks/table/use-pagination';
import useTableSelect from '@/hooks/table/use-table-select';
import { useDebouncedSearch } from '@/hooks/table/use-debounced-search';
import { useUserControllerFind } from '@/services/generated/api';
import type { UserControllerFindParams } from '@/services/generated/model/userControllerFindParams';
import { useMemo, useState } from 'react';

const PAGE_SIZE = 10;

export function useUsersTable() {
  const [page, setPage] = useState(1);
  const {
    value: query,
    setValue: setQuery,
    debouncedValue: searchQuery,
  } = useDebouncedSearch();
  const [phoneFilter, setPhoneFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const params: UserControllerFindParams = {
    page,
    limit: PAGE_SIZE,
    name: searchQuery || null,
    phoneNumber: null,
    email: null,
    role: null,
    countryCode: phoneFilter === 'all' ? null : phoneFilter,
    status: statusFilter === 'all' ? null : statusFilter.toUpperCase() as NonNullable<UserControllerFindParams['status']>,
  };
  const { data, isLoading } = useUserControllerFind(params);
  const rows = useMemo(() => data?.users ?? [], [data?.users]);
  const totalPages = Math.max(data?.totalPages ?? 1, 1);
  const { allSelected, toggleAll, toggleRow, selected } = useTableSelect(rows.map((user) => user.id));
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
    setQuery,
    phoneFilter,
    setPhoneFilter,
    statusFilter,
    setStatusFilter,
    allSelected,
    toggleAll,
    toggleRow,
    selected,
  };
}
