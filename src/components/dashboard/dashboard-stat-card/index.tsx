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
import { IconSvgObject } from '@/types/icons';

interface DashboardStatCardProps {
  icon?: IconSvgObject;
  title: string;
}

interface DashboardStatCardProps {
  icon?: IconSvgObject;
  title: string;
}

export default function DashboardStatCard({
  icon = Wallet02Icon,
  title = 'Sem titulo',
}: DashboardStatCardProps) {
  return (
    <div className='bg-white rounded-[8px] py-3 px-2 border border-border'>
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-3'>
          <div className='rounded-full border border-border text-icon p-2 bg-[#F7F7FF]'>
            <HugeiconsIcon icon={icon} size={24} color='currentColor' />
          </div>
          <h3 className='text-text-primary font-medium'>{title}</h3>
        </div>
        <div>
          <Select>
            <SelectTrigger className='w-35 border-none bg-transparent! text-text-secondary hidden'>
              <SelectValue placeholder='Últimos 10 dias' />
            </SelectTrigger>

            <SelectContent alignItemWithTrigger={false}>
              <SelectGroup>
                <SelectItem key={'sans'} value={'Sans-serif'}>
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
      <div className='flex items-center justify-between gap-2'>
        <p className='text-text-secondary font-medium text-xs'>
          Em relação a semana passada
        </p>
        <div className='relative shadow-sm rounded-full'>
          <div className='text-transparent relative top-0 right-0  flex items-center gap-0.5 rounded-full py-0.5 px-2 '>
            <HugeiconsIcon
              icon={ArrowBigUpDashIcon}
              size={18}
              color='currentColor'
              className='opacity-0'
            />
            <span className='font-bold opacity-0'>48%</span>
            <div className='absolute w-14 h-4 top-1 rounded-full bg-[#00FF66]'></div>
          </div>
          <div className='text-white top-0  right-0 absolute bg-transparent backdrop-blur-sm   flex items-center gap-0.5 rounded-full py-0.5 px-2 '>
            <HugeiconsIcon
              icon={ArrowBigUpDashIcon}
              size={18}
              color='currentColor'
            />
            <span className='font-bold'>48%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
