import { useState } from 'react';

export default function useTableSelect(visibleIds: string[]) {
  const [selected, setSelected] = useState<Record<string, boolean>>(
    {}
  );

  const allSelected =
    visibleIds.length > 0 && visibleIds.every((id) => selected[id]);

  function toggleAll(checked: boolean) {
    setSelected((previous) => {
      const next = { ...previous };
      visibleIds.forEach((id) => {
        if (checked) next[id] = true;
        else delete next[id];
      });
      return next;
    });
  }

  function toggleRow(id: string, checked: boolean) {
    setSelected((previous) => {
      if (checked) return { ...previous, [id]: true };
      const next = { ...previous };
      delete next[id];
      return next;
    });
  }

  return {
    allSelected,
    toggleAll,
    toggleRow,
    setSelected,
    selected,
  };
}
