export const ALERT_ILLUSTRATIONS = {
  alert: '/dashboard/alert.gif',
  lock: '/dashboard/lock.gif',
} as const;

export type AlertIllustrationType = keyof typeof ALERT_ILLUSTRATIONS;

export const DEFAULT_ALERT_ILLUSTRATION: AlertIllustrationType = 'alert';
