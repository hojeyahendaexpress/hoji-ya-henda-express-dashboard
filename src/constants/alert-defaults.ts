import { AlertOptions, AlertReasonConfig } from '@/types/alert';
import { DEFAULT_ALERT_ILLUSTRATION } from './alert-illustrations';

export const ALERT_DEFAULTS = {
  title: 'Tem certeza que deseja continuar?',
  description:
    'Esta ação não poderá ser desfeita. Tem certeza de que deseja continuar?',
  primaryLabel: 'Confirmar',
  cancelLabel: 'Cancelar',
  reason: {
    label: 'Motivo',
    placeholder: 'Escreva aqui o motivo',
    required: false,
    requiredMessage: 'Este campo é obrigatório',
  },
} as const;

export interface ResolvedAlert {
  title: string;
  description: string;
  illustration: NonNullable<AlertOptions['illustration']>;
  reason: Required<AlertReasonConfig> | null;
  primaryAction: NonNullable<AlertOptions['primaryAction']> & {
    label: string;
  };
  cancelAction: NonNullable<AlertOptions['cancelAction']> & { label: string };
  closeOnConfirm: boolean;
}

export function resolveAlertOptions(options: AlertOptions = {}): ResolvedAlert {
  const reasonConfig =
    options.reason === true
      ? {}
      : typeof options.reason === 'object'
        ? options.reason
        : null;

  return {
    title: options.title?.trim() || ALERT_DEFAULTS.title,
    description: options.description?.trim() || ALERT_DEFAULTS.description,
    illustration: options.illustration ?? DEFAULT_ALERT_ILLUSTRATION,
    reason: reasonConfig ? { ...ALERT_DEFAULTS.reason, ...reasonConfig } : null,
    primaryAction: {
      ...options.primaryAction,
      label: options.primaryAction?.label ?? ALERT_DEFAULTS.primaryLabel,
    },
    cancelAction: {
      ...options.cancelAction,
      label: options.cancelAction?.label ?? ALERT_DEFAULTS.cancelLabel,
    },
    closeOnConfirm: options.closeOnConfirm ?? true,
  };
}
