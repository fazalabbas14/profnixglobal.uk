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
      throw new Error(`Binance HTTP ${res.status}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchBinanceQuotes(instruments) {
  const mapped = instruments.filter((i) => i.providers?.binance);
  if (!mapped.length || !env.enableBinancePublic) return new Map();

  const symbolsParam = encodeURIComponent(JSON.stringify(mapped.map((i) => i.providers.binance)));
  const url = `${env.binanceBaseUrl}/api/v3/ticker/24hr?symbols=${symbolsParam}`;
  const data = await fetchJson(url);

  const byPair = new Map();
  for (const row of Array.isArray(data) ? data : []) {
    byPair.set(row.symbol, row);
  }

  const results = new Map();
  const fetchedAt = new Date().toISOString();

  for (const inst of mapped) {
    const row = byPair.get(inst.providers.binance);
    if (!row) continue;
    const price = Number.parseFloat(row.lastPrice);
    if (!Number.isFinite(price)) continue;

    const prevClose = Number.parseFloat(row.prevClosePrice);
    const change = Number.parseFloat(row.priceChange);
    const changePercent = Number.parseFloat(row.priceChangePercent);
    const high24h = Number.parseFloat(row.highPrice);
    const low24h = Number.parseFloat(row.lowPrice);
    const volume = Number.parseFloat(row.quoteVolume);
    const bid = Number.parseFloat(row.bidPrice);
    const ask = Number.parseFloat(row.askPrice);
    const closeTimeMs = Number.parseInt(row.closeTime, 10);

    results.set(inst.symbol, {
      price,
      bid: Number.isFinite(bid) ? bid : null,
      ask: Number.isFinite(ask) ? ask : null,
      previousClose: Number.isFinite(prevClose) ? prevClose : null,
      change: Number.isFinite(change) ? change : null,
      changePercent: Number.isFinite(changePercent) ? changePercent : null,
      high24h: Number.isFinite(high24h) ? high24h : null,
      low24h: Number.isFinite(low24h) ? low24h : null,
      volume: Number.isFinite(volume) ? volume : null,
      status: 'Live',
      statusReason: 'Real-time spot quote (Binance public exchange ticker, USDT parity)',
      source: 'Binance Spot',
      timestamp: Number.isFinite(closeTimeMs) ? new Date(closeTimeMs).toISOString() : fetchedAt,
      fetchedAt
    });
  }

  return results;
}

export async function fetchBinanceHistory(instrument, range = '7d') {
  const pair = instrument?.providers?.binance;
  if (!pair || !env.enableBinancePublic) return null;

  const rangeMap = {
    '1d': { interval: '15m', limit: 96 },
    '7d': { interval: '2h', limit: 84 },
    '30d': { interval: '12h', limit: 60 },
    '90d': { interval: '1d', limit: 90 }
  };
  const cfg = rangeMap[range] || rangeMap['7d'];
  const url = `${env.binanceBaseUrl}/api/v3/klines?symbol=${encodeURIComponent(pair)}&interval=${cfg.interval}&limit=${cfg.limit}`;
  const klines = await fetchJson(url);
  if (!Array.isArray(klines) || !klines.length) return null;

  return {
    source: 'Binance Spot',
    status: 'Live',
    range,
    points: klines
      .map((k) => ({
        timestamp: new Date(k[0]).toISOString(),
        open: Number.parseFloat(k[1]),
        high: Number.parseFloat(k[2]),
        low: Number.parseFloat(k[3]),
        close: Number.parseFloat(k[4]),
        volume: Number.parseFloat(k[5])
      }))
      .filter((p) => Number.isFinite(p.close))
  };
}
