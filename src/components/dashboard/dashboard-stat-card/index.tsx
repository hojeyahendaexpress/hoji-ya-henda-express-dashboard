import {
  ArrowBigUpDashIcon,
  Wallet02Icon,
} from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function DashboardStatCard() {
  return (
    <div className='bg-white rounded-[8px] py-3 px-2'>
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-3'>
          <div className='rounded-full border border-border text-icon p-2 bg-[#F7F7FF]'>
            <HugeiconsIcon icon={Wallet02Icon} size={24} color='currentColor' />
          </div>
          <h3 className='text-text-primary font-medium'>Receitas</h3>
        </div>
        <div>
          <Select items={[]}>
            <SelectTrigger className='w-35 border-none bg-transparent! text-text-secondary'>
              <SelectValue placeholder=' Últimos 10 dias' />
            </SelectTrigger>

            <SelectContent alignItemWithTrigger={false}>
              <SelectGroup>
                <SelectItem key={'xyz'} value={'zyz'}>
                  Últimos 8 dias
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>

      <span className='text-[22px] font-semibold text-text-primary my-3 block'>
        340.465 Kz
      </span>
      <div className='flex items-center justify-between'>
        <p className='text-text-secondary font-medium text-xs'>
          Em relação a semana passada
        </p>
        <div className='text-white flex gap-0.5 rounded-full py-0.5 px-2 bg-accent-foreground'>
          <HugeiconsIcon
            icon={ArrowBigUpDashIcon}
            size={18}
            color='currentColor'
          />
          <span>48%</span>
        </div>
      </div>
    </div>
  );
}
