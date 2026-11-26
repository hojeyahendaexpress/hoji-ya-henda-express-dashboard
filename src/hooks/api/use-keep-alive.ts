'use client';

import { useEffect } from 'react';

const FIVE_MINUTES = 3 * 60 * 1000;

export function useKeepAlive(
  url: string = process.env.NEXT_PUBLIC_BASE_URL ?? '',
  interval: number = FIVE_MINUTES
) {
  useEffect(() => {
    if (!url) return;

    const ping = async () => {
      try {
        await fetch(url, { method: 'GET', cache: 'no-store' });
      } catch {}
    };

    ping();
    const id = setInterval(ping, interval);

    return () => clearInterval(id);
  }, [url, interval]);
}
