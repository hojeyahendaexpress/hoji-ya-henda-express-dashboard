import { Button } from '@/components/ui/Button';
import { Download01Icon } from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';

export default function TableDownloadButton() {
  return (
    <Button size='sm'>
      <div className='flex gap-2'>
        <span>Baixar Relatório</span>

        <HugeiconsIcon icon={Download01Icon} size={20} color='currentColor' />
      </div>
    </Button>
  );
}
