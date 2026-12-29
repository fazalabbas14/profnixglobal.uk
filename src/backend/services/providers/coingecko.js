import { env } from '../../config/env.js';

async function fetchJson(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), env.requestTimeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json', 'User-Agent': 'ProfnixGlobal-MarketProxy/1.0' }
    });
    if (!res.ok) {
      throw new Error(`CoinGecko HTTP ${res.status}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchCoinGeckoQuotes(instruments) {
  const mapped = instruments.filter((i) => i.providers?.coingecko);
  if (!mapped.length || !env.enableCoinGeckoPublic) return new Map();

  const ids = mapped.map((i) => i.providers.coingecko).join(',');
  const url = `${env.coingeckoBaseUrl}/coins/markets?vs_currency=usd&ids=${encodeURIComponent(ids)}&price_change_percentage=24h`;
  const data = await fetchJson(url);

  const byId = new Map();
  for (const row of Array.isArray(data) ? data : []) {
    byId.set(row.id, row);
  }

  const results = new Map();
  const fetchedAt = new Date().toISOString();

  for (const inst of mapped) {
    const row = byId.get(inst.providers.coingecko);
    if (!row || !Number.isFinite(row.current_price)) continue;

    const changePercent = Number.isFinite(row.price_change_percentage_24h)
      ? row.price_change_percentage_24h
      : null;
    const change = Number.isFinite(row.price_change_24h) ? row.price_change_24h : null;
    const previousClose = change !== null ? row.current_price - change : null;

    results.set(inst.symbol, {
      price: row.current_price,
      bid: null,
      ask: null,
      previousClose,
      change,
      changePercent,
      high24h: Number.isFinite(row.high_24h) ? row.high_24h : null,
      low24h: Number.isFinite(row.low_24h) ? row.low_24h : null,
      volume: Number.isFinite(row.total_volume) ? row.total_volume : null,
      marketCap: Number.isFinite(row.market_cap) ? row.market_cap : null,
      status: 'Delayed',
      statusReason: 'Aggregated crypto market feed (CoinGecko public API)',
      source: 'CoinGecko',
      timestamp: row.last_updated || fetchedAt,
      fetchedAt
    });
  }

  return results;
}

export async function fetchCoinGeckoHistory(instrument, range = '7d') {
  const id = instrument?.providers?.coingecko;
  if (!id || !env.enableCoinGeckoPublic) return null;

  const daysMap = { '1d': 1, '7d': 7, '30d': 30, '90d': 90 };
  const days = daysMap[range] || 7;
  const url = `${env.coingeckoBaseUrl}/coins/${encodeURIComponent(id)}/market_chart?vs_currency=usd&days=${days}`;
  const data = await fetchJson(url);

  const prices = Array.isArray(data?.prices) ? data.prices : [];
  if (!prices.length) return null;

  return {
    source: 'CoinGecko',
    status: 'Delayed',
    range,
    points: prices
      .map(([ts, price]) => ({
        timestamp: new Date(ts).toISOString(),
        close: Number(price)
      }))
      .filter((p) => Number.isFinite(p.close))
  };
}
