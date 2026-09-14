import {
  ArrowBigDownDashIcon,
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
import { cn } from '@/lib/utils';
import { IconSvgObject } from '@/types/icons';

interface DashboardStatCardProps {
  icon?: IconSvgObject;
  title: string;
  value: string;
  percentage: string;
  isIncrease: boolean;
  comparisonText?: string;
  period?: string;
}

export default function DashboardStatCard({
  icon = Wallet02Icon,
  title,
  value,
  percentage,
  isIncrease,
  comparisonText = 'Em relação a semana passada',
  period = 'Últimos 10 dias',
}: DashboardStatCardProps) {
  const indicatorColor = isIncrease ? 'bg-[#00FF66]' : 'bg-[#FF0004]';
  const IndicatorIcon = isIncrease ? ArrowBigUpDashIcon : ArrowBigDownDashIcon;

  return (
    <div className='rounded-[8px] border border-border bg-white px-2 py-3'>
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-3'>
          <div className='rounded-full border border-border bg-[#F7F7FF] p-2 text-icon'>
            <HugeiconsIcon icon={icon} size={24} color='currentColor' />
          </div>

          <h3 className='font-medium text-text-primary'>{title}</h3>
        </div>

        <Select>
          <SelectTrigger className='hidden w-35 border-none bg-transparent! text-text-secondary'>
            <SelectValue placeholder={period} />
          </SelectTrigger>

          <SelectContent alignItemWithTrigger={false}>
            <SelectGroup>
              <SelectItem value='8-days'>Últimos 8 dias</SelectItem>
              <SelectItem value='10-days'>Últimos 10 dias</SelectItem>
              <SelectItem value='30-days'>Últimos 30 dias</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <span className='my-3 block text-[22px] font-semibold text-text-primary'>
        {value}
      </span>

      <div className='flex items-center justify-between gap-2'>
        <p className='text-xs font-medium text-text-secondary'>
          {comparisonText}
        </p>

        <div className='relative rounded-full shadow-sm'>
          <div className='flex items-center gap-0.5 rounded-full px-2 py-0.5 text-transparent'>
            <HugeiconsIcon
              icon={IndicatorIcon}
              size={18}
              color='currentColor'
            />

            <span className='font-bold'>{percentage}</span>
            <div
              className={cn(
                'absolute w-14 h-4 top-1 rounded-full',
                indicatorColor
              )}
            ></div>
          </div>

          <div className='absolute right-0 top-0 flex items-center gap-0.5 rounded-full bg-transparent px-2 py-0.5 text-white backdrop-blur-sm'>
            <HugeiconsIcon
              icon={IndicatorIcon}
              size={18}
              color='currentColor'
            />

            <span className='font-bold'>{percentage}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
