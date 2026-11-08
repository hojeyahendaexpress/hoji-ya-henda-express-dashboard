'use client';

import {
  TABLE_SEARCH_DEBOUNCE_MS,
  TABLE_SEARCH_MIN_CHARACTERS,
} from '@/constants/table-search';
import { useEffect, useState } from 'react';

export function useDebouncedSearch() {
  const [value, setValue] = useState('');
  const [debouncedTerm, setDebouncedTerm] = useState('');

  const searchTerm = value.trim();
  const isSearchable =
    searchTerm.length >= TABLE_SEARCH_MIN_CHARACTERS;

  useEffect(() => {
    if (!isSearchable) return;

    const timeout = window.setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, TABLE_SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(timeout);
  }, [isSearchable, searchTerm]);

  const debouncedValue = isSearchable ? debouncedTerm : '';

  return { value, setValue, debouncedValue };
}
