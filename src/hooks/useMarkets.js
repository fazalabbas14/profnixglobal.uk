'use client';

import { useEffect, useState, useCallback } from 'react';

/** Cloudflare Workers use short REST polling rather than a process-held SSE broadcaster. */
export function useMarkets() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [connection, setConnection] = useState('connecting');
  const [refreshing, setRefreshing] = useState(false);

  const fetchSnapshot = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setRefreshing(true);
    try {
      const res = await fetch('/api/markets', {
        headers: { Accept: 'application/json' }
      });
      if (!res.ok) throw new Error(`Market API returned HTTP ${res.status}`);
      const json = await res.json();
      setData(json);
      setError(null);
      setConnection('polling');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach market data API.');
      setConnection('offline');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    let timer;

    const stopPolling = () => {
      if (timer) window.clearInterval(timer);
      timer = undefined;
    };

    const startPolling = (refreshImmediately = false) => {
      if (!active || document.visibilityState === 'hidden') return;
      stopPolling();
      if (refreshImmediately) fetchSnapshot({ silent: true });
      timer = window.setInterval(() => {
        if (active && document.visibilityState === 'visible') fetchSnapshot({ silent: true });
      }, 20_000);
    };

    startPolling(true);
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') stopPolling();
      else startPolling(true);
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      active = false;
      stopPolling();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [fetchSnapshot]);

  return {
    snapshot: data,
    instruments: data?.instruments || [],
    categories: data?.categories || [],
    providers: data?.providers || {},
    updatedAt: data?.updatedAt || null,
    summary: data?.summary || null,
    loading,
    refreshing,
    error,
    connection,
    refresh: () => fetchSnapshot({ silent: false })
  };
}
