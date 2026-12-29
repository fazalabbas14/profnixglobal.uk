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
      throw new Error(`Frankfurter HTTP ${res.status}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function isoDateDaysAgo(days) {
  const d = new Date(Date.now() - days * 86_400_000);
  return d.toISOString().slice(0, 10);
}

/**
 * Fetches official European Central Bank daily reference FX rates via Frankfurter.
 * Always labeled honestly as `Reference` (never `Live`).
 */
export async function fetchFrankfurterQuotes(instruments) {
  const mapped = instruments.filter((i) => i.providers?.frankfurter);
  if (!mapped.length || !env.enableFrankfurterEcb) return new Map();

  // Pull a 10-day window so we always get the latest 2 published ECB business-day rates for accurate day-over-day delta
  const start = isoDateDaysAgo(10);
  const url = `${env.frankfurterBaseUrl}/${start}..?from=EUR&to=USD,GBP,JPY,CHF,AUD,CAD`;
  const data = await fetchJson(url);

  const dates = Object.keys(data?.rates || {}).sort();
  if (!dates.length) return new Map();

  const latestDate = dates[dates.length - 1];
  const prevDate = dates.length > 1 ? dates[dates.length - 2] : null;
  const latestRates = { EUR: 1, ...(data.rates[latestDate] || {}) };
  const prevRates = prevDate ? { EUR: 1, ...(data.rates[prevDate] || {}) } : null;

  const referenceTimestamp = `${latestDate}T16:00:00.000Z`; // ECB reference publication time (~16:00 CET / 15:00-16:00 UTC)
  const fetchedAt = new Date().toISOString();
  const results = new Map();

  for (const inst of mapped) {
    const { base, target } = inst.providers.frankfurter;
    const baseNow = latestRates[base];
    const targetNow = latestRates[target];
    if (!Number.isFinite(baseNow) || !Number.isFinite(targetNow) || baseNow === 0) continue;

    const price = targetNow / baseNow;
    let previousClose = null;
    let change = null;
    let changePercent = null;

    if (prevRates && Number.isFinite(prevRates[base]) && Number.isFinite(prevRates[target]) && prevRates[base] !== 0) {
      previousClose = prevRates[target] / prevRates[base];
      change = price - previousClose;
      changePercent = previousClose !== 0 ? (change / previousClose) * 100 : null;
    }

    results.set(inst.symbol, {
      price,
      bid: null,
      ask: null,
      previousClose,
      change,
      changePercent,
      high24h: null,
      low24h: null,
      volume: null,
      status: 'Reference',
      statusReason: `Official European Central Bank daily reference rate (${latestDate}).`,
      source: 'ECB Reference',
      timestamp: referenceTimestamp,
      fetchedAt
    });
  }

  return results;
}

export async function fetchFrankfurterHistory(instrument, range = '30d') {
  const mapping = instrument?.providers?.frankfurter;
  if (!mapping || !env.enableFrankfurterEcb) return null;

  const daysMap = { '1d': 10, '7d': 14, '30d': 35, '90d': 95 };
  const start = isoDateDaysAgo(daysMap[range] || 35);
  const { base, target } = mapping;
  const url = `${env.frankfurterBaseUrl}/${start}..?from=${encodeURIComponent(base)}&to=${encodeURIComponent(target)}`;
  const data = await fetchJson(url);

  const dates = Object.keys(data?.rates || {}).sort();
  if (!dates.length) return null;

  const points = dates
    .map((date) => ({
      timestamp: `${date}T16:00:00.000Z`,
      close: Number(data.rates[date]?.[target])
    }))
    .filter((p) => Number.isFinite(p.close));

  if (!points.length) return null;

  return {
    source: 'ECB Reference',
    status: 'Reference',
    range,
    note: 'Daily European Central Bank reference fixing.',
    points
  };
}
