'use client';

import { cn } from '@/lib/utils';

export type OrderStatus =
  | 'pending'
  | 'delivering'
  | 'completed'
  | 'cancelled'
  | 'active'
  | 'blocked'
  | 'inactive';

interface StatusConfig {
  label: string;
  dot: string;
  badge: string;
}

const STATUS_MAP: Record<OrderStatus, StatusConfig> = {
  pending: {
    label: 'Pendente',
    dot: 'bg-[#FFC609]',
    badge: 'bg-[#FFF3D2] text-[#FFC609]',
  },
  delivering: {
    label: 'Entregando',
    dot: 'bg-primary',
    badge: 'bg-[#E3E4FC] text-primary',
  },
  completed: {
    label: 'Concluído',
    dot: 'bg-[#0AD08B]',
    badge: 'bg-[#DFF7E4] text-[#00C853]',
  },
  active: {
    label: 'Ativo',
    dot: 'bg-[#0AD08B]',
    badge: 'bg-[#DFF7E4] text-[#00C853]',
  },
  blocked: {
    label: 'Bloqueado',
    dot: 'bg-destructive',
    badge: 'bg-destructive/10 text-destructive',
  },
  inactive: {
    label: 'Inative',
    dot: 'bg-[#FFC609]',
    badge: 'bg-[#FFF3D2] text-[#FFC609]',
  },
  cancelled: {
    label: 'Cancelado',
    dot: 'bg-destructive',
    badge: 'bg-destructive/10 text-destructive',
  },
};

interface TableStatusProps {
  status: OrderStatus;
  className?: string;
}

export function TableStatus({ status, className }: TableStatusProps) {
  const config = STATUS_MAP[status];

  if (!config) {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-2.5 rounded-full px-2 py-2 text-xs font-semibold text-primary',
          className
        )}
      >
        {status}
      </span>
    );
  }

  return (
    <span
      className={cn(
        'inline-flex w-fit items-center gap-2.5 rounded-full px-2 py-2 text-xs font-semibold',
        config.badge,
        className
      )}
    >
      <span className={cn('h-2.5 w-2.5 rounded-full', config.dot)} />
      <span className='leading-2'>{config.label}</span>
    </span>
  );
}
