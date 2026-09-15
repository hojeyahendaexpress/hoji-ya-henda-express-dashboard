'use client';

import { Toast } from '@/providers/toast-provider';
import { IconSvgObject } from '@/types/icons';
import {
  Alert01Icon,
  AlertCircleIcon,
  Cancel01Icon,
  CheckmarkCircle01Icon,
  InformationCircleIcon,
} from '@hugeicons-pro/core-solid-rounded';
import { HugeiconsIcon } from '@hugeicons/react';
import { motion } from 'framer-motion';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastInput {
  title: string;
  description?: string;
  type?: ToastType;
  actionLabel?: string;
  onAction?: () => void;
  duration?: number;
}

const config: Record<ToastType, { color: string; icon: IconSvgObject }> = {
  success: { color: '#22c55e', icon: CheckmarkCircle01Icon },
  error: { color: '#ef4444', icon: AlertCircleIcon },
  warning: { color: '#f59e0b', icon: Alert01Icon },
  info: { color: '#7476ed', icon: InformationCircleIcon },
};

export function ToastItem({
  toast,
  onClose,
}: {
  toast: Toast;
  onClose: () => void;
}) {
  const type = toast.type ?? 'info';
  const { color, icon } = config[type];

  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ type: 'spring', duration: 0.35 }}
      className='flex items-center gap-3 bg-linear-to-b from-[#4e4e4e] to-[#0a0a0a] rounded-3xl overflow-hidden px-4 py-3 shadow-lg pointer-events-auto'
    >
      <div
        className='flex items-center justify-center rounded-full shrink-0'
        style={{ width: 34, height: 34, backgroundColor: `${color}22` }}
      >
        <HugeiconsIcon icon={icon} color={color} size={18} />
      </div>

      <div className='flex-1 min-w-0'>
        <p className='font-semibold text-xs text-white'>{toast.title}</p>
        {toast.description && (
          <p className='text-[11.5px] mt-0.5 text-white/60'>
            {toast.description}
          </p>
        )}
      </div>

      <div className='flex flex-col items-end'>
        {!toast.actionLabel && (
          <button onClick={onClose} className='shrink-0'>
            <HugeiconsIcon icon={Cancel01Icon} color='#AFBACA' size={18} />
          </button>
        )}

        {toast.actionLabel && (
          <button
            onClick={() => {
              toast?.onAction?.();
              onClose();
            }}
            className='p-2 px-3 rounded-full bg-muted'
          >
            <span className='text-[11.5px] font-semibold'>
              {toast.actionLabel}
            </span>
          </button>
        )}
      </div>
    </motion.div>
  );
}
