import type { Button } from '@/components/ui/Button';
import { AlertIllustrationType } from '@/constants/alert-illustrations';
import type { ComponentProps } from 'react';

type ButtonVariant = ComponentProps<typeof Button>['variant'];

export interface AlertConfirmPayload {
  reason?: string;
}

export interface AlertReasonConfig {
  label?: string;
  placeholder?: string;
  required?: boolean;
  requiredMessage?: string;
}

export interface AlertCancelAction {
  label?: string;
  onClick?: () => void;
}

export interface AlertPrimaryAction {
  label?: string;
  variant?: ButtonVariant;
  onClick?: (payload: AlertConfirmPayload) => void | Promise<void>;
}

export interface AlertOptions {
  title?: string;
  description?: string;
  illustration?: AlertIllustrationType;
  reason?: boolean | AlertReasonConfig;
  primaryAction?: AlertPrimaryAction;
  cancelAction?: AlertCancelAction;
  closeOnConfirm?: boolean;
}

export interface AlertContextValue {
  alert: (options?: AlertOptions) => void;
  close: () => void;
}
