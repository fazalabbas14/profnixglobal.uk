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
      throw new Error(`Twelve Data HTTP ${res.status}`);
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

export async function fetchTwelveDataQuotes(instruments) {
  if (!env.twelveDataApiKey) return new Map();

  const mapped = instruments.filter((i) => i.providers?.twelveData);
  if (!mapped.length) return new Map();

  // Batch symbols to stay respectful of API rate limits
  const symbols = mapped.map((i) => i.providers.twelveData).join(',');
  const url = `${env.twelveDataBaseUrl}/quote?symbol=${encodeURIComponent(symbols)}&apikey=${encodeURIComponent(env.twelveDataApiKey)}`;
  const payload = await fetchJson(url);

  const fetchedAt = new Date().toISOString();
  const status = tierStatusLabel(env.twelveDataTier);
  const results = new Map();

  const rowsBySymbol = mapped.length === 1 && payload?.symbol
    ? { [payload.symbol]: payload }
    : payload;

  for (const inst of mapped) {
    const row = rowsBySymbol?.[inst.providers.twelveData];
    if (!row || row.code || row.status === 'error') continue;

    const price = Number.parseFloat(row.close);
    if (!Number.isFinite(price)) continue;

    const prevClose = Number.parseFloat(row.previous_close);
    const change = Number.parseFloat(row.change);
    const changePercent = Number.parseFloat(row.percent_change);
    const high24h = Number.parseFloat(row.high);
    const low24h = Number.parseFloat(row.low);
    const volume = Number.parseFloat(row.volume);

    let ts = fetchedAt;
    if (Number.isFinite(row.timestamp)) {
      ts = new Date(row.timestamp * 1000).toISOString();
    } else if (row.datetime) {
      const parsed = Date.parse(row.datetime);
      if (Number.isFinite(parsed)) ts = new Date(parsed).toISOString();
    }

    results.set(inst.symbol, {
      price,
      bid: null,
      ask: null,
      previousClose: Number.isFinite(prevClose) ? prevClose : null,
      change: Number.isFinite(change) ? change : null,
      changePercent: Number.isFinite(changePercent) ? changePercent : null,
      high24h: Number.isFinite(high24h) ? high24h : null,
      low24h: Number.isFinite(low24h) ? low24h : null,
      volume: Number.isFinite(volume) ? volume : null,
      status: row.is_market_open === false ? 'Market Closed' : status,
      statusReason: `Twelve Data ${env.twelveDataTier} tier API feed`,
      source: 'Twelve Data',
      timestamp: ts,
      fetchedAt
    });
  }

  return results;
}

export async function fetchTwelveDataHistory(instrument, range = '30d') {
  if (!env.twelveDataApiKey || !instrument?.providers?.twelveData) return null;

  const cfg = {
    '1d': { interval: '15min', outputsize: 96 },
    '7d': { interval: '2h', outputsize: 84 },
    '30d': { interval: '1day', outputsize: 30 },
    '90d': { interval: '1day', outputsize: 90 }
  }[range] || { interval: '1day', outputsize: 30 };

  const url =
    `${env.twelveDataBaseUrl}/time_series?symbol=${encodeURIComponent(instrument.providers.twelveData)}` +
    `&interval=${cfg.interval}&outputsize=${cfg.outputsize}&apikey=${encodeURIComponent(env.twelveDataApiKey)}`;

  const data = await fetchJson(url);
  if (!Array.isArray(data?.values) || !data.values.length) return null;

  const points = [...data.values]
    .reverse()
    .map((v) => ({
      timestamp: new Date(v.datetime).toISOString(),
      open: Number.parseFloat(v.open),
      high: Number.parseFloat(v.high),
      low: Number.parseFloat(v.low),
      close: Number.parseFloat(v.close),
      volume: v.volume ? Number.parseFloat(v.volume) : null
    }))
    .filter((p) => Number.isFinite(p.close));

  return {
    source: 'Twelve Data',
    status: tierStatusLabel(env.twelveDataTier),
    range,
    points
  };
}
