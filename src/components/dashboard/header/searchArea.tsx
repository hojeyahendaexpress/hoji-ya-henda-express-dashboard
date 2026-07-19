import { Input } from '@/components/ui/Input';
import { Search01Icon } from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';

export default function SearchAreaHeader() {
  return (
    <div className='max-w-116 w-110'>
      <Input
        placeholder='Pesquisar'
        leftItem={
          <HugeiconsIcon icon={Search01Icon} size={24} color='currentColor' />
        }
      ></Input>
    </div>
  );
}
