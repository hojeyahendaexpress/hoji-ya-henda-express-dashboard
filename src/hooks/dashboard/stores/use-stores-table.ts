'use client';

import usePagination from '@/hooks/table/use-pagination';
import useTableSelect from '@/hooks/table/use-table-select';
import { useStoreControllerFind } from '@/services/generated/api';
import type { StoreControllerFindParams } from '@/services/generated/model/storeControllerFindParams';
import { useMemo, useState } from 'react';

const PAGE_SIZE = 10;

export function useStoresTable() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('all');
  const [verification, setVerification] = useState('all');

  const params: StoreControllerFindParams = {
    page,
    limit: PAGE_SIZE,
    status:
      status === 'all'
        ? undefined
        : (status as NonNullable<
            StoreControllerFindParams['status']
          >),
    isVerified:
      verification === 'all'
        ? undefined
        : verification === 'verified',
  };
  const { data, isLoading } = useStoreControllerFind(params);
  const rows = useMemo(() => data?.stores ?? [], [data?.stores]);
  const totalPages = Math.max(data?.totalPages ?? 1, 1);
  const { allSelected, toggleAll, toggleRow, selected } =
    useTableSelect(rows.map((store) => store.slug));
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
    status,
    setStatus: (value: string) => {
      setStatus(value);
      changePage(1);
    },
    verification,
    setVerification: (value: string) => {
      setVerification(value);
      changePage(1);
    },
    allSelected,
    toggleAll,
    toggleRow,
    selected,
  };
}
