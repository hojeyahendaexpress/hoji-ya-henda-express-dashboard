'use client';

import { useMemo, useState } from 'react';

type PaginationItem = number | 'ellipsis';

interface UsePaginationProps {
  totalPages: number;
  initialPage?: number;
  siblingCount?: number;
}

function buildPages(
  currentPage: number,
  totalPages: number,
  siblingCount: number
): PaginationItem[] {
  const totalNumbers = siblingCount * 2 + 5; // primeiro + ultimo + atual + 2 ellipsis + siblings

  if (totalPages <= totalNumbers) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const leftSibling = Math.max(currentPage - siblingCount, 1);
  const rightSibling = Math.min(currentPage + siblingCount, totalPages);

  const showLeftEllipsis = leftSibling > 2;
  const showRightEllipsis = rightSibling < totalPages - 1;

  if (!showLeftEllipsis && showRightEllipsis) {
    const leftRange = Array.from(
      { length: 3 + siblingCount * 2 },
      (_, i) => i + 1
    );
    return [...leftRange, 'ellipsis', totalPages];
  }

  if (showLeftEllipsis && !showRightEllipsis) {
    const rightRange = Array.from(
      { length: 3 + siblingCount * 2 },
      (_, i) => totalPages - (3 + siblingCount * 2) + i + 1
    );
    return [1, 'ellipsis', ...rightRange];
  }

  const middleRange = Array.from(
    { length: rightSibling - leftSibling + 1 },
    (_, i) => leftSibling + i
  );
  return [1, 'ellipsis', ...middleRange, 'ellipsis', totalPages];
}

export default function usePagination({
  totalPages,
  initialPage = 1,
  siblingCount = 1,
}: UsePaginationProps) {
  const [currentPage, setCurrentPage] = useState(initialPage);

  const pages = useMemo(
    () => buildPages(currentPage, totalPages, siblingCount),
    [currentPage, totalPages, siblingCount]
  );

  const canGoPrev = currentPage > 1;
  const canGoNext = currentPage < totalPages;

  function goToPage(page: number) {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  }

  function goToPrev() {
    if (canGoPrev) setCurrentPage((prev) => prev - 1);
  }

  function goToNext() {
    if (canGoNext) setCurrentPage((prev) => prev + 1);
  }

  return {
    currentPage,
    pages,
    canGoPrev,
    canGoNext,
    goToPage,
    goToPrev,
    goToNext,
  };
}
