'use client';

import { useKeepAlive } from '@/hooks/api/use-keep-alive';

export function KeepAlive() {
  useKeepAlive();
  return null;
}
