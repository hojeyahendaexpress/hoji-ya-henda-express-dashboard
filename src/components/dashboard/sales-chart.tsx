// src/components/dashboard/sales-chart.tsx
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
import { cn } from '@/lib/utils';

type Period = 'daily' | 'weekly' | 'annually';
type SalesPoint = { label: string; value: number; sales: number };

const PERIODS: { value: Period; label: string }[] = [
  { value: 'daily', label: 'Diário' },
  { value: 'weekly', label: 'Semanal' },
  { value: 'annually', label: 'Anual' },
];

// Substitui por dados reais (API / Orval)
const DATA: Record<Period, SalesPoint[]> = {
  daily: [
    { label: 'SEG', value: 1200, sales: 420 },
    { label: 'TER', value: 1800, sales: 610 },
    { label: 'QUA', value: 1500, sales: 530 },
    { label: 'QUI', value: 2600, sales: 880 },
    { label: 'SEX', value: 3100, sales: 1020 },
    { label: 'SÁB', value: 2400, sales: 790 },
    { label: 'DOM', value: 1900, sales: 640 },
  ],
  weekly: [
    { label: 'S1', value: 2100, sales: 700 },
    { label: 'S2', value: 3200, sales: 1100 },
    { label: 'S3', value: 2800, sales: 950 },
    { label: 'S4', value: 3900, sales: 1300 },
  ],
  annually: [
    { label: 'JAN', value: 2450, sales: 810 },
    { label: 'FEV', value: 3300, sales: 1100 },
    { label: 'MAR', value: 1900, sales: 640 },
    { label: 'ABR', value: 2700, sales: 900 },
    { label: 'MAI', value: 4050, sales: 1400 },
    { label: 'JUN', value: 3200, sales: 1080 },
    { label: 'JUL', value: 3300, sales: 1120 },
    { label: 'AGO', value: 3348, sales: 1348 },
    { label: 'SET', value: 3400, sales: 1150 },
    { label: 'OUT', value: 2650, sales: 900 },
    { label: 'NOV', value: 2100, sales: 700 },
    { label: 'DEZ', value: 3750, sales: 1250 },
  ],
};

const chartConfig = {
  value: { label: 'Vendas', color: '#4F46FF' },
} satisfies ChartConfig;

// Alturas fixas para a linha vertical do ponto ativo chegar ao eixo X
const CHART_HEIGHT = 288; // h-72
const X_AXIS_HEIGHT = 40;
const PLOT_BOTTOM = CHART_HEIGHT - X_AXIS_HEIGHT;

const formatAxis = (v: number) =>
  v >= 1000 ? `${v / 1000}k` : String(v);

function ActiveDot({ cx, cy }: { cx?: number; cy?: number }) {
  if (cx == null || cy == null) return null;
  return (
    <g>
      <line
        x1={cx}
        x2={cx}
        y1={cy}
        y2={PLOT_BOTTOM}
        stroke='#4F46FF'
        strokeWidth={2}
      />
      <circle
        cx={cx}
        cy={cy}
        r={6}
        fill='#4F46FF'
        stroke='#fff'
        strokeWidth={2}
      />
    </g>
  );
}

function SalesTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: { payload: SalesPoint }[];
}) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;

  return (
    <div className='relative rounded-xl bg-[#1E1B3A] px-4 py-2 text-center text-white shadow-lg'>
      {/* seta à esquerda */}
      <span className='absolute -left-1 top-1/2 size-3 -translate-y-1/2 rotate-45 rounded-xs bg-[#1E1B3A]' />
      <p className='text-xs text-white/80'>
        {point.sales.toLocaleString('pt-AO')} vendas
      </p>
      <p className='text-base font-bold'>
        {point.value.toLocaleString('pt-AO')} Kz
      </p>
    </div>
  );
}

type SalesChartProps = {
  title?: string;
  total?: string;
  variation?: number; // % vs ano anterior
};

export function SalesChart({
  title = 'Vendas 2026',
  total = '12,7k Kz',
  variation = 1.3,
}: SalesChartProps) {
  const [period, setPeriod] = useState<Period>('annually');
  const positive = variation >= 0;

  return (
    <div className='rounded-2xl border border-border bg-white p-6'>
      <div className='flex items-start justify-between gap-4'>
        <div>
          <p className='text-lg text-text-secondary'>{title}</p>
          <div className='mt-1 flex items-center gap-3'>
            <span className='text-4xl font-bold text-[#1E1B3A]'>
              {total}
            </span>
            <span
              className={cn(
                'flex items-center gap-1.5 text-sm font-medium',
                positive ? 'text-[#00C985]' : 'text-red-500'
              )}
            >
              <span
                className={cn(
                  'size-2.5 rounded-full',
                  positive ? 'bg-[#00C985]' : 'bg-red-500'
                )}
              />
              {Math.abs(variation)}%
            </span>
            <span className='text-sm uppercase tracking-widest text-text-secondary'>
              vs ano anterior
            </span>
          </div>
        </div>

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

      <ChartContainer
        config={chartConfig}
        className='mt-6 aspect-auto h-72 w-full'
      >
        <AreaChart
          data={DATA[period]}
          margin={{ left: 0, right: 0, top: 8 }}
        >
          <defs>
            <linearGradient
              id='fill-value'
              x1='0'
              y1='0'
              x2='0'
              y2='1'
            >
              <stop
                offset='5%'
                stopColor='var(--color-value)'
                stopOpacity={0.25}
              />
              <stop
                offset='95%'
                stopColor='var(--color-value)'
                stopOpacity={0.02}
              />
            </linearGradient>
          </defs>

          <CartesianGrid vertical={false} stroke='#E8E8F2' />
          <XAxis
            dataKey='label'
            height={X_AXIS_HEIGHT}
            tickLine={false}
            axisLine={false}
            tickMargin={12}
            tick={{ fontSize: 13, fill: '#6B6B8A', letterSpacing: 1 }}
          />
          <YAxis
            orientation='right'
            domain={[0, 5000]}
            ticks={[0, 1000, 2000, 3000, 4000, 5000]}
            tickLine={false}
            axisLine={false}
            tickMargin={12}
            width={40}
            tickFormatter={formatAxis}
            tick={{ fontSize: 15, fill: '#6B6B8A' }}
          />

          <ChartTooltip
            content={<SalesTooltip />}
            cursor={false}
            offset={16}
            isAnimationActive={false}
          />

          <Area
            dataKey='value'
            type='natural'
            stroke='var(--color-value)'
            strokeWidth={3}
            fill='url(#fill-value)'
            activeDot={<ActiveDot />}
          />
        </AreaChart>
      </ChartContainer>
    </div>
  );
}
