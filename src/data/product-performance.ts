export type PerformancePeriod = 'daily' | 'weekly' | 'annually';

export interface PerformancePoint {
  label: string;
  views: number;
  sales: number;
  revenue: number;
}

function build(
  labels: string[],
  views: number[]
): PerformancePoint[] {
  return labels.map((label, i) => ({
    label,
    views: views[i],
    sales: Math.round(views[i] * (0.62 + (i % 3) * 0.04)),
    revenue: Math.round(views[i] * (0.42 + (i % 4) * 0.03)),
  }));
}

export const PERFORMANCE_DATA: Record<
  PerformancePeriod,
  PerformancePoint[]
> = {
  daily: build(
    [
      '01',
      '02',
      '03',
      '04',
      '05',
      '06',
      '07',
      '08',
      '09',
      '10',
      '11',
      '12',
      '13',
      '14',
    ],
    [
      820, 1100, 640, 1450, 1900, 1320, 980, 2100, 1750, 1200, 1600,
      2300, 1850, 2050,
    ]
  ),
  weekly: build(
    [
      'S1',
      'S2',
      'S3',
      'S4',
      'S5',
      'S6',
      'S7',
      'S8',
      'S9',
      'S10',
      'S11',
      'S12',
    ],
    [
      2100, 2600, 1800, 3100, 3600, 2900, 3300, 2700, 3900, 3400,
      2500, 4100,
    ]
  ),
  annually: build(
    [
      'JAN',
      'FEV',
      'MAR',
      'ABR',
      'MAI',
      'JUN',
      'JUL',
      'AGO',
      'SET',
      'OUT',
      'NOV',
      'DEZ',
    ],
    [
      2400, 3300, 1900, 2700, 4000, 3200, 3500, 3400, 2600, 2700,
      2100, 3800,
    ]
  ),
};
