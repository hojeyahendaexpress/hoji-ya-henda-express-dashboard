'use client';

import { Search01Icon } from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';
import { Input } from '@/components/ui/Input';

type TableSearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export default function TableSearchInput({ value, onChange, placeholder = 'Pesquisar' }: TableSearchInputProps) {
  return (
    <Input
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      aria-label={placeholder}
      className='h-10 w-56 rounded-md bg-input'
      leftItem={<HugeiconsIcon icon={Search01Icon} size={18} color='currentColor' />}
    />
  );
}
