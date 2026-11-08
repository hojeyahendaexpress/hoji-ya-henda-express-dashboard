// src/components/dashboard/products/product-conversion-chart.tsx
'use client';

import {
  CONVERSION_RATE,
  CONVERSION_SEGMENTS,
  type ConversionSegment,
} from '@/data/product-conversions';

const CX = 150;
const CY = 150;
const RADIUS = 120;
const STROKE = 14;
const GAP_DEG = 3;
const CAP_DEG = (STROKE / 2 / RADIUS) * (180 / Math.PI);

function polar(deg: number) {
  const rad = (deg * Math.PI) / 180;
  return {
    x: CX + RADIUS * Math.cos(rad),
    y: CY - RADIUS * Math.sin(rad),
  };
}

function arcPath(from: number, to: number) {
  const a = polar(from);
  const b = polar(to);
  return `M ${a.x} ${a.y} A ${RADIUS} ${RADIUS} 0 0 1 ${b.x} ${b.y}`;
}

function buildSegments(segments: ConversionSegment[]) {
  const total = segments.reduce((sum, s) => sum + s.weight, 0);
  const available = 180 - GAP_DEG * (segments.length - 1);

  let cursor = 180;
  return segments.map((segment) => {
    const span = (segment.weight / total) * available;
    const visualStart = cursor;
    const visualEnd = cursor - span;
    cursor = visualEnd - GAP_DEG;

    const pathStart = visualStart - CAP_DEG;
    const pathEnd = Math.min(visualEnd + CAP_DEG, pathStart - 0.1);

    return {
      ...segment,
      path: arcPath(pathStart, pathEnd),
      middle: (visualStart + visualEnd) / 2,
    };
  });
}

export function ProductConversionChart() {
  const segments = buildSegments(CONVERSION_SEGMENTS);
  const last = segments[segments.length - 1];
  const knob = polar(last.middle);

  return (
    <div className='rounded-2xl border border-border bg-white p-6'>
      <h3 className='text-[18px] font-medium text-text-primary'>
        Conversões do produto
      </h3>

      <div className='relative mx-auto mt-6 w-full max-w-sm'>
        <svg
          viewBox='0 0 300 165'
          className='w-full'
          role='img'
          aria-label={`Taxa de conversão: ${CONVERSION_RATE}%`}
        >
          {segments.map((segment) => (
            <path
              key={segment.key}
              d={segment.path}
              fill='none'
              stroke={segment.color}
              strokeWidth={STROKE}
              strokeLinecap='round'
            />
          ))}

          <circle
            cx={knob.x}
            cy={knob.y}
            r={13}
            fill='#fff'
            stroke={last.color}
            strokeWidth={8}
            className='drop-shadow-md'
          />
        </svg>

        <span className='absolute inset-x-0 bottom-2 text-center text-5xl font-bold text-text-primary'>
          {CONVERSION_RATE}%
        </span>
      </div>

      <div className='mt-8 grid grid-cols-2 gap-x-6 gap-y-6'>
        {segments.map((segment) => (
          <div key={segment.key} className='flex items-start gap-3'>
            <span
              className='mt-1.5 size-3 shrink-0 rounded-full'
              style={{ backgroundColor: segment.color }}
            />
            <div>
              <p className='text-sm font-medium text-text-primary'>
                {segment.label}
              </p>
              <p className='text-xs text-text-secondary'>
                {segment.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
