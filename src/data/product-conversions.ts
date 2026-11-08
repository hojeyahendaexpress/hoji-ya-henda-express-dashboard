export interface ConversionSegment {
  key: string;
  label: string;
  description: string;
  color: string;
  weight: number;
}

export const CONVERSION_RATE = 73;

export const CONVERSION_SEGMENTS: ConversionSegment[] = [
  {
    key: 'views',
    label: 'Visualizações',
    description: '456 de visualizações',
    color: '#FF6B8A',
    weight: 46,
  },
  {
    key: 'cart',
    label: 'Adições ao carrinho',
    description: '560 de carrinho',
    color: '#FFB5C5',
    weight: 14,
  },
  {
    key: 'purchases',
    label: 'Compras realizadas',
    description: '2.345 de compras feitas',
    color: '#FFE83A',
    weight: 14,
  },
  {
    key: 'rate',
    label: 'Taxa de conversões',
    description: 'Visualizações que viraram vendas',
    color: '#7EE57A',
    weight: 14,
  },
];
