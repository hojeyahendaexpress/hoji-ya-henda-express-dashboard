// src/components/dashboard/products/product-performance-chart.tsx
'use client';

import { useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from 'recharts';

import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
} from '@/components/ui/chart';
import {
  PERFORMANCE_DATA,
  type PerformancePeriod,
  type PerformancePoint,
} from '@/data/product-performance';
import { cn } from '@/lib/utils';

const chartConfig = {
  views: { label: 'Visualizações', color: '#4F46FF' },
  sales: { label: 'Vendas', color: '#00C985' },
  revenue: { label: 'Receita', color: '#FFB800' },
} satisfies ChartConfig;

const PERIODS: { value: PerformancePeriod; label: string }[] = [
  { value: 'daily', label: 'Diário' },
  { value: 'weekly', label: 'Semanal' },
  { value: 'annually', label: 'Anual' },
];

const formatAxis = (value: number) =>
  value >= 1000 ? `${value / 1000}k` : String(value);

function PerformanceTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: { payload: PerformancePoint }[];
}) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;

  return (
    <div className='rounded-lg bg-[#1E1B3A] px-4 py-2 text-center text-white shadow-lg'>
      <p className='text-xs text-white/80'>
        {point.sales.toLocaleString('pt-AO')} vendas
      </p>
      <p className='text-base font-bold'>
        {point.revenue.toLocaleString('pt-AO')} Kz
      </p>
    </div>
  );
}

export function ProductPerformanceChart() {
  const [period, setPeriod] = useState<PerformancePeriod>('annually');
  const data = PERFORMANCE_DATA[period];

  return (
    <div className='rounded-2xl border border-border bg-white p-6'>
      <div className='flex items-center justify-between gap-4'>
        <h3 className='text-[18px] font-medium text-text-primary'>
          Desempenho do produto
        </h3>

        <div className='flex items-center gap-1 rounded-xl bg-[#F7F7FF] p-1'>
          {PERIODS.map((item) => (
            <button
              key={item.value}
              type='button'
              onClick={() => setPeriod(item.value)}
              className={cn(
                'rounded-lg px-5 py-2 text-sm font-medium transition-colors',
                period === item.value
                  ? 'bg-[#1E1B3A] text-white'
                  : 'text-text-secondary hover:text-text-primary'
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className='mt-6 flex items-center justify-center gap-6'>
        {Object.entries(chartConfig).map(([key, item]) => (
          <div key={key} className='flex items-center gap-2'>
            <span
              className='h-2.5 w-6 rounded-full'
              style={{ backgroundColor: item.color }}
            />
            <span className='text-sm text-text-secondary'>
              {item.label}
            </span>
          </div>
        ))}
      </div>

      <ChartContainer
        config={chartConfig}
        className='mt-4 aspect-auto h-72 w-full'
      >
        <AreaChart data={data} margin={{ left: 0, right: 0, top: 8 }}>
          <defs>
            {Object.keys(chartConfig).map((key) => (
              <linearGradient
                key={key}
                id={`fill-${key}`}
                x1='0'
                y1='0'
                x2='0'
                y2='1'
              >
                <stop
                  offset='5%'
                  stopColor={`var(--color-${key})`}
                  stopOpacity={0.25}
                />
                <stop
                  offset='95%'
                  stopColor={`var(--color-${key})`}
                  stopOpacity={0.02}
                />
              </linearGradient>
            ))}
          </defs>

          <CartesianGrid vertical={false} stroke='#E8E8F2' />
          <XAxis
            dataKey='label'
            tickLine={false}
            axisLine={false}
            tickMargin={12}
            tick={{ fontSize: 12, fill: '#6B6B8A' }}
          />
          <YAxis
            orientation='right'
            tickLine={false}
            axisLine={false}
            tickMargin={12}
            width={36}
            tickFormatter={formatAxis}
            tick={{ fontSize: 13, fill: '#6B6B8A' }}
          />

          <ChartTooltip
            content={<PerformanceTooltip />}
            cursor={{ stroke: '#4F46FF', strokeWidth: 2 }}
          />

          <Area
            dataKey='views'
            type='natural'
            stroke='var(--color-views)'
            strokeWidth={3}
            fill='url(#fill-views)'
            activeDot={{
              r: 6,
              fill: '#4F46FF',
              stroke: '#fff',
              strokeWidth: 2,
            }}
          />
          <Area
            dataKey='sales'
            type='natural'
            stroke='var(--color-sales)'
            strokeWidth={3}
            fill='url(#fill-sales)'
            activeDot={false}
          />
          <Area
            dataKey='revenue'
            type='natural'
            stroke='var(--color-revenue)'
            strokeWidth={3}
            fill='url(#fill-revenue)'
            activeDot={false}
          />
        </AreaChart>
      </ChartContainer>
    </div>
  );
}
