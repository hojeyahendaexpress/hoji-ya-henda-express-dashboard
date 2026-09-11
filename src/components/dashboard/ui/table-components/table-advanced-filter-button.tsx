import { Button } from '@/components/ui/Button';
import { FilterHorizontalIcon } from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';

export default function TableAdvancedFilterButton() {
  return (
    <Button variant='outline' size='sm'>
      <div className='flex gap-2'>
        <span>Filtros avançados</span>

        <HugeiconsIcon
          icon={FilterHorizontalIcon}
          size={20}
          color='currentColor'
        />
      </div>
    </Button>
  );
}
