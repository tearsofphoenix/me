import { useEffect, useState } from 'react';
import type { SystemStatus } from '../types/site';

const fallbackStatus: SystemStatus = {
  status: 'Booting',
  runtime: 'Cloudflare Worker',
  location: 'LOCAL',
  timestamp: '',
};

export function useSystemStatus() {
  const [status, setStatus] = useState<SystemStatus>(fallbackStatus);

  useEffect(() => {
    let cancelled = false;

    async function loadStatus() {
      try {
        const response = await fetch('/api/status');

        if (!response.ok) {
          throw new Error('Worker status unavailable');
        }

        const data = (await response.json()) as SystemStatus;

        if (!cancelled) {
          setStatus(data);
        }
      } catch {
        if (!cancelled) {
          setStatus({
            ...fallbackStatus,
            status: 'Preview',
          });
        }
      }
    }

    void loadStatus();

    return () => {
      cancelled = true;
    };
  }, []);

  return status;
}
