'use client';

import { TableCategoryIcon } from '@/components/dashboard/ui/table-components/table-category-icon';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/Form';
import { Input } from '@/components/ui/Input';
import type { CreateCategoryFormValues } from '@/hooks/categories/use-create-category-form';
import { useFormContext } from 'react-hook-form';

export function CategoryIconField() {
  const { control } = useFormContext<CreateCategoryFormValues>();

  return (
    <FormField
      control={control}
      name='icon'
      render={({ field }) => {
        const iconClass = field.value?.trim();

        return (
          <FormItem>
            <FormLabel>Ícone da categoria</FormLabel>
            <FormControl>
              <div className='relative'>
                <Input
                  {...field}
                  value={field.value ?? ''}
                  placeholder='hgi hgi-duotone hgi-rounded hgi-dress-04'
                  className='pr-14'
                />
                {iconClass && (
                  <div className='pointer-events-none absolute right-4 top-1/2 -translate-y-1/2'>
                    <TableCategoryIcon value={iconClass} size={22} />
                  </div>
                )}
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
}
