/* eslint-disable @next/next/no-img-element */
'use client';

import { Button } from '@/components/ui/Button';
import { FormLabel } from '@/components/ui/Form';
import { Textarea } from '@/components/ui/textarea';
import {
  createContext,
  useContext,
  type ComponentProps,
  type ReactNode,
} from 'react';
import { FormProvider, useForm, useFormContext } from 'react-hook-form';

import {
  ALERT_ILLUSTRATIONS,
  AlertIllustrationType,
} from '@/constants/alert-illustrations';
import { AlertConfirmPayload } from '@/types/alert';

interface AlertFormValues {
  reason: string;
}

interface AlertDialogContextValue {
  onCancel: () => void;
  isSubmitting: boolean;
}

const AlertDialogContext = createContext<AlertDialogContextValue | null>(null);

function useAlertDialogContext() {
  const ctx = useContext(AlertDialogContext);
  if (!ctx) {
    throw new Error(
      'AlertDialog.* deve ser usado dentro de <AlertDialog.Root>'
    );
  }
  return ctx;
}

interface RootProps {
  onConfirm: (payload: AlertConfirmPayload) => void | Promise<void>;
  onCancel: () => void;
  children: ReactNode;
}

function Root({ onConfirm, onCancel, children }: RootProps) {
  const methods = useForm<AlertFormValues>({ defaultValues: { reason: '' } });

  const submit = methods.handleSubmit(async ({ reason }) => {
    await onConfirm({ reason: reason?.trim() || undefined });
  });

  return (
    <FormProvider {...methods}>
      <AlertDialogContext.Provider
        value={{ onCancel, isSubmitting: methods.formState.isSubmitting }}
      >
        <form onSubmit={submit} noValidate>
          {children}
        </form>
      </AlertDialogContext.Provider>
    </FormProvider>
  );
}

function Illustration({ type }: { type: AlertIllustrationType }) {
  return (
    <div className='flex items-center justify-center p-14'>
      <img src={ALERT_ILLUSTRATIONS[type]} alt={type} width={64} height={64} />
    </div>
  );
}

function Title({ children }: { children: ReactNode }) {
  return (
    <h3 className='text-text-primary font-bold text-[18px] text-center'>
      {children}
    </h3>
  );
}

function Description({ children }: { children: ReactNode }) {
  return (
    <p className='text-[14px] text-text-secondary leading-6 mt-3 mb-4 text-center'>
      {children}
    </p>
  );
}

interface ReasonFieldProps {
  label: string;
  placeholder: string;
  required: boolean;
  requiredMessage: string;
}

function ReasonField({
  label,
  placeholder,
  required,
  requiredMessage,
}: ReasonFieldProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext<AlertFormValues>();
  const reasonError = errors.reason;

  return (
    <div className='mb-10'>
      <FormLabel>{label}</FormLabel>
      <Textarea
        placeholder={placeholder}
        className='h-38.75'
        aria-invalid={!!reasonError}
        aria-describedby={reasonError ? 'alert-reason-error' : undefined}
        {...register('reason', {
          validate: (value) =>
            !required || value.trim().length > 0 || requiredMessage,
        })}
      />
      {reasonError?.message && (
        <p
          id='alert-reason-error'
          role='alert'
          className='text-xs font-medium text-destructive mt-1'
        >
          {String(reasonError.message)}
        </p>
      )}
    </div>
  );
}

interface ActionsProps {
  primaryLabel: string;
  cancelLabel: string;
  primaryVariant?: ComponentProps<typeof Button>['variant'];
}

function Actions({
  primaryLabel,
  cancelLabel,
  primaryVariant = 'tertiary',
}: ActionsProps) {
  const { onCancel, isSubmitting } = useAlertDialogContext();

  return (
    <div className='flex gap-6'>
      <Button
        type='submit'
        className='w-[50%]'
        variant={primaryVariant}
        disabled={isSubmitting}
      >
        {primaryLabel}
      </Button>
      <Button
        type='button'
        className='w-[50%]'
        onClick={onCancel}
        disabled={isSubmitting}
      >
        {cancelLabel}
      </Button>
    </div>
  );
}

export const AlertDialog = {
  Root,
  Illustration,
  Title,
  Description,
  ReasonField,
  Actions,
};
