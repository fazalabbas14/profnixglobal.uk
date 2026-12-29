import { env } from '../../config/env.js';

async function fetchJson(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), env.requestTimeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' }
    });
    if (!res.ok) {
      throw new Error(`Finnhub HTTP ${res.status}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function tierStatusLabel(tier) {
  if (tier === 'live') return 'Live';
  if (tier === 'reference') return 'Reference';
  return 'Delayed';
}

export async function fetchFinnhubQuotes(instruments) {
  if (!env.finnhubApiKey) return new Map();

  // Prioritize shares and indices (or any instrument with finnhub mapping)
  const mapped = instruments.filter((i) => i.providers?.finnhub);
  const results = new Map();
  const fetchedAt = new Date().toISOString();
  const status = tierStatusLabel(env.finnhubTier);

  await Promise.allSettled(
    mapped.map(async (inst) => {
      const symbol = inst.providers.finnhub;
      const url = `${env.finnhubBaseUrl}/quote?symbol=${encodeURIComponent(symbol)}&token=${encodeURIComponent(env.finnhubApiKey)}`;
      const q = await fetchJson(url);
      if (!q || !Number.isFinite(q.c) || q.c === 0) return;

      results.set(inst.symbol, {
        price: q.c,
        bid: null,
        ask: null,
        previousClose: Number.isFinite(q.pc) && q.pc > 0 ? q.pc : null,
        change: Number.isFinite(q.d) ? q.d : null,
        changePercent: Number.isFinite(q.dp) ? q.dp : null,
        high24h: Number.isFinite(q.h) && q.h > 0 ? q.h : null,
        low24h: Number.isFinite(q.l) && q.l > 0 ? q.l : null,
        volume: null,
        status,
        statusReason: `Finnhub ${env.finnhubTier} tier API feed`,
        source: 'Finnhub',
        timestamp: Number.isFinite(q.t) && q.t > 0 ? new Date(q.t * 1000).toISOString() : fetchedAt,
        fetchedAt
      });
    })
  );

  return results;
}

export async function fetchFinnhubHistory(instrument, range = '30d') {
  if (!env.finnhubApiKey || !instrument?.providers?.finnhub) return null;

  const nowSec = Math.floor(Date.now() / 1000);
  const config = {
    '1d': { resolution: '15', span: 86_400 },
    '7d': { resolution: '60', span: 7 * 86_400 },
    '30d': { resolution: 'D', span: 30 * 86_400 },
    '90d': { resolution: 'D', span: 90 * 86_400 }
  }[range] || { resolution: 'D', span: 30 * 86_400 };

  const url =
    `${env.finnhubBaseUrl}/stock/candle?symbol=${encodeURIComponent(instrument.providers.finnhub)}` +
    `&resolution=${config.resolution}&from=${nowSec - config.span}&to=${nowSec}` +
    `&token=${encodeURIComponent(env.finnhubApiKey)}`;

  const data = await fetchJson(url);
  if (data?.s !== 'ok' || !Array.isArray(data.t) || !Array.isArray(data.c)) return null;

  return {
    source: 'Finnhub',
    status: tierStatusLabel(env.finnhubTier),
    range,
    points: data.t.map((ts, idx) => ({
      timestamp: new Date(ts * 1000).toISOString(),
      open: Number(data.o?.[idx]),
      high: Number(data.h?.[idx]),
      low: Number(data.l?.[idx]),
      close: Number(data.c[idx])
    }))
  };
}
