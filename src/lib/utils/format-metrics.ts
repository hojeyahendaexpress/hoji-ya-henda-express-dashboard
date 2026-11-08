export function formatCount(value: unknown): string {
  return typeof value === 'number' && Number.isFinite(value)
    ? value.toLocaleString('pt-AO')
    : '0';
}

export function formatPercent(value: unknown): string {
  return typeof value === 'number' && Number.isFinite(value)
    ? `${value.toLocaleString('pt-AO', { maximumFractionDigits: 1 })}%`
    : '0%';
}

const NOT_INFORMED = 'Não informado';

export function formatText(
  value: unknown,
  fallback = NOT_INFORMED
): string {
  return typeof value === 'string' && value.trim() ? value : fallback;
}

export function formatDate(value: unknown): string {
  if (typeof value !== 'string' && !(value instanceof Date)) {
    return NOT_INFORMED;
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? NOT_INFORMED
    : date.toLocaleDateString('pt-AO');
}

// formatKz passa a aceitar também string (o basePrice vem como string)
export function formatKz(value: unknown): string {
  const amount = Number(value);
  return `${(Number.isFinite(amount) ? amount : 0).toLocaleString('pt-AO')} Kz`;
}
