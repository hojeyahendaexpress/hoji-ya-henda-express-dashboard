import { orders } from '@/data/orders';
import { useState } from 'react';

export default function useTableSelect() {
  const [selected, setSelected] = useState<Record<string, boolean>>({});

  const allSelected =
    orders.length > 0 && orders.every((order) => selected[order.id]);

  function toggleAll(checked: boolean) {
    const next: Record<string, boolean> = {};

    orders.forEach((order) => {
      next[order.id] = checked;
    });

    setSelected(next);
  }

  function toggleRow(id: string, checked: boolean) {
    setSelected((prev) => ({
      ...prev,
      [id]: checked,
    }));
  }

  return {
    allSelected,
    toggleAll,
    toggleRow,
    setSelected,
    selected,
  };
}
