// src/components/dashboard/monthly-activity-chart.tsx
'use client';

type ActivitySegment = {
  key: string;
  value: number; // percentagem
  color: string;
};

// Substitui por dados reais (ou importa de '@/data/...')
const SEGMENTS: ActivitySegment[] = [
  { key: 'a', value: 11, color: '#4338FF' },
  { key: 'b', value: 24, color: '#9B2DFF' },
  { key: 'c', value: 26, color: '#E0C8FF' },
  { key: 'd', value: 39, color: '#C7D2FE' },
];

const AVERAGE_RANGE = '1.05';
const APPROVED = 410;

const CX = 150;
const CY = 150;
const OUTER = 140;
const INNER = 78;
const CORNER = 9; // raio dos cantos arredondados
const GAP_DEG = 7;
const START_DEG = -38; // 0° = 12h, sentido horário

function polar(radius: number, deg: number) {
  const rad = (deg * Math.PI) / 180;
  return {
    x: CX + radius * Math.sin(rad),
    y: CY - radius * Math.cos(rad),
  };
}

/**
 * Setor anelar encolhido em CORNER; o traço com a mesma cor e
 * strokeLinejoin='round' devolve o tamanho e arredonda os cantos.
 */
function sectorPath(from: number, to: number) {
  const ro = OUTER - CORNER;
  const ri = INNER + CORNER;
  const insetOuter = (CORNER / ro) * (180 / Math.PI);
  const insetInner = (CORNER / ri) * (180 / Math.PI);

  const o0 = polar(ro, from + insetOuter);
  const o1 = polar(ro, to - insetOuter);
  const i1 = polar(ri, to - insetInner);
  const i0 = polar(ri, from + insetInner);
  const large = to - from > 180 ? 1 : 0;

  return [
    `M ${o0.x} ${o0.y}`,
    `A ${ro} ${ro} 0 ${large} 1 ${o1.x} ${o1.y}`,
    `L ${i1.x} ${i1.y}`,
    `A ${ri} ${ri} 0 ${large} 0 ${i0.x} ${i0.y}`,
    'Z',
  ].join(' ');
}

function buildSegments(segments: ActivitySegment[]) {
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  const available = 360 - GAP_DEG * segments.length;

  let cursor = START_DEG;
  return segments.map((segment) => {
    const span = (segment.value / total) * available;
    const from = cursor;
    const to = cursor + span;
    cursor = to + GAP_DEG;

    return {
      ...segment,
      path: sectorPath(from, to),
      label: polar((OUTER + INNER) / 2, (from + to) / 2),
    };
  });
}

export function MonthlyActivityChart() {
  const segments = buildSegments(SEGMENTS);

  return (
    <div className='rounded-2xl border border-border bg-white p-6'>
      <div className='border-b border-border pb-3'>
        <p className='text-lg text-text-secondary'>Estatísticas</p>
        <h3 className='text-xl font-bold text-[#1E1B3A]'>
          Atividade mensal
        </h3>
      </div>

      <div className='relative mx-auto mt-8 w-full max-w-xs'>
        <svg
          viewBox='0 0 300 300'
          className='w-full'
          role='img'
          aria-label='Atividade mensal'
        >
          {segments.map((segment) => (
            <g key={segment.key}>
              <path
                d={segment.path}
                fill={segment.color}
                stroke={segment.color}
                strokeWidth={CORNER * 2}
                strokeLinejoin='round'
              />
              <text
                x={segment.label.x}
                y={segment.label.y}
                textAnchor='middle'
                dominantBaseline='central'
                fill='#fff'
                fontSize={22}
                fontWeight={800}
              >
                {segment.value}%
              </text>
            </g>
          ))}
        </svg>

        <div className='absolute inset-0 flex flex-col items-center justify-center'>
          <span className='text-4xl font-bold text-[#1E1B3A]'>
            {AVERAGE_RANGE}
          </span>
          <span className='text-base text-text-secondary'>Média</span>
        </div>
      </div>

      <div className='mt-8 flex items-center justify-between'>
        <div className='flex items-center gap-3'>
          <span className='size-3 rounded-full bg-[#4338FF]' />
          <span className='text-lg font-bold text-[#4B4B72]'>
            Aprovados
          </span>
        </div>
        <span className='text-2xl text-text-secondary'>
          {APPROVED}
        </span>
      </div>
    </div>
  );
}
