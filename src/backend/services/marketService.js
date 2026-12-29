import { env } from '../config/env.js';
import { INSTRUMENTS, MARKET_CATEGORIES, findInstrument } from '../data/instruments.js';
import { MemoryCache } from './cache.js';
import { isMarketOpen } from './marketHours.js';
import { fetchBinanceQuotes, fetchBinanceHistory } from './providers/binance.js';
import { fetchCoinGeckoQuotes, fetchCoinGeckoHistory } from './providers/coingecko.js';
import { fetchFrankfurterQuotes, fetchFrankfurterHistory } from './providers/frankfurter.js';
import { fetchFinnhubQuotes, fetchFinnhubHistory } from './providers/finnhub.js';
import { fetchTwelveDataQuotes, fetchTwelveDataHistory } from './providers/twelveData.js';
import { logger } from '../utils/logger.js';

const SNAPSHOT_KEY = 'markets:snapshot';
const STALE_THRESHOLD_MS = 120_000; // 2 minutes for live feeds

class MarketService {
  constructor() {
    this.cache = new MemoryCache();
    this.refreshPromise = null;
    this.lastGoodQuotes = new Map();
    this.providerHealth = {
      binance: { enabled: env.enableBinancePublic, configured: true, status: 'idle', lastError: null, lastSuccessAt: null },
      coingecko: { enabled: env.enableCoinGeckoPublic, configured: true, status: 'idle', lastError: null, lastSuccessAt: null },
      frankfurter: { enabled: env.enableFrankfurterEcb, configured: true, status: 'idle', lastError: null, lastSuccessAt: null },
      twelveData: { enabled: Boolean(env.twelveDataApiKey), configured: Boolean(env.twelveDataApiKey), status: env.twelveDataApiKey ? 'idle' : 'unconfigured', lastError: null, lastSuccessAt: null },
      finnhub: { enabled: Boolean(env.finnhubApiKey), configured: Boolean(env.finnhubApiKey), status: env.finnhubApiKey ? 'idle' : 'unconfigured', lastError: null, lastSuccessAt: null }
    };
  }

  async runProvider(name, fn) {
    const state = this.providerHealth[name];
    if (!state) return new Map();
    // Wrangler secrets/vars are injected at request time in Workers. Re-evaluate optional feeds.
    if (name === 'twelveData') { state.enabled = Boolean(env.twelveDataApiKey); state.configured = state.enabled; }
    if (name === 'finnhub') { state.enabled = Boolean(env.finnhubApiKey); state.configured = state.enabled; }
    if (name === 'binance') { state.enabled = env.enableBinancePublic; state.configured = state.enabled; }
    if (name === 'coingecko') { state.enabled = env.enableCoinGeckoPublic; state.configured = state.enabled; }
    if (name === 'frankfurter') { state.enabled = env.enableFrankfurterEcb; state.configured = state.enabled; }
    if (!state.enabled) return new Map();
    try {
      const map = await fn();
      state.status = 'healthy';
      state.lastError = null;
      state.lastSuccessAt = new Date().toISOString();
      return map;
    } catch (err) {
      state.status = 'degraded';
      state.lastError = err.message;
      logger.warn(`Provider ${name} failed`, { error: err.message });
      return new Map();
    }
  }

  missingProviderMessage(inst) {
    if (inst.category === 'metals' || inst.category === 'energy') {
      return 'Live quote temporarily unavailable. Contact our brokerage desk for current benchmark pricing.';
    }
    if (inst.category === 'shares' || inst.category === 'indices') {
      return 'Exchange quote temporarily unavailable. Contact our advisory desk for latest market levels.';
    }
    if (inst.category === 'forex') {
      return 'Foreign exchange feed is temporarily unavailable. Please check back shortly.';
    }
    return 'Market price is temporarily unavailable. Please refresh shortly.';
  }

  buildInstrumentRecord(inst, quote, now) {
    const session = isMarketOpen(inst.category, now);
    if (!quote) {
      return {
        symbol: inst.symbol,
        slug: inst.slug,
        displayName: inst.displayName,
        category: inst.category,
        base: inst.base,
        quote: inst.quote,
        unit: inst.unit,
        digits: inst.digits,
        description: inst.description,
        tradingSession: inst.tradingSession,
        price: null,
        bid: null,
        ask: null,
        previousClose: null,
        change: null,
        changePercent: null,
        high24h: null,
        low24h: null,
        volume: null,
        marketCap: null,
        status: 'Unavailable',
        statusReason: this.missingProviderMessage(inst),
        source: null,
        timestamp: null,
        fetchedAt: now.toISOString(),
        stale: false,
        marketOpen: session.open,
        sessionNote: session.note
      };
    }

    let status = quote.status;
    let statusReason = quote.statusReason;
    let stale = false;

    const quoteAgeMs = quote.fetchedAt ? now.getTime() - Date.parse(quote.fetchedAt) : 0;
    if (quoteAgeMs > STALE_THRESHOLD_MS && status === 'Live') {
      status = 'Delayed';
      stale = true;
      statusReason = `Last verified quote is ${Math.round(quoteAgeMs / 1000)}s old (upstream refresh delayed).`;
    }

    // Never represent an instrument whose cash session is closed as Live
    if (!session.open && inst.category !== 'crypto' && status === 'Live') {
      status = 'Market Closed';
      statusReason = `${session.note}. Showing last verified quote.`;
    }

    return {
      symbol: inst.symbol,
      slug: inst.slug,
      displayName: inst.displayName,
      category: inst.category,
      base: inst.base,
      quote: inst.quote,
      unit: inst.unit,
      digits: inst.digits,
      description: inst.description,
      tradingSession: inst.tradingSession,
      price: quote.price,
      bid: quote.bid ?? null,
      ask: quote.ask ?? null,
      previousClose: quote.previousClose ?? null,
      change: quote.change ?? null,
      changePercent: quote.changePercent ?? null,
      high24h: quote.high24h ?? null,
      low24h: quote.low24h ?? null,
      volume: quote.volume ?? null,
      marketCap: quote.marketCap ?? null,
      status,
      statusReason,
      source: quote.source,
      timestamp: quote.timestamp,
      fetchedAt: quote.fetchedAt,
      stale,
      marketOpen: session.open,
      sessionNote: session.note
    };
  }

  async refreshSnapshot() {
    if (this.refreshPromise) {
      return this.refreshPromise;
    }

    this.refreshPromise = this._performRefresh().finally(() => {
      this.refreshPromise = null;
    });

    return this.refreshPromise;
  }

  async _performRefresh() {
    const now = new Date();
    // Run licensed + public providers in parallel with strict timeouts
    const [twelveMap, finnhubMap, binanceMap, frankfurterMap] = await Promise.all([
      this.runProvider('twelveData', () => fetchTwelveDataQuotes(INSTRUMENTS)),
      this.runProvider('finnhub', () => fetchFinnhubQuotes(INSTRUMENTS)),
      this.runProvider('binance', () => fetchBinanceQuotes(INSTRUMENTS.filter((i) => i.category === 'crypto'))),
      this.runProvider('frankfurter', () => fetchFrankfurterQuotes(INSTRUMENTS.filter((i) => i.category === 'forex')))
    ]);

    // Use CoinGecko as fallback only if Binance returned nothing for crypto
    const missingCrypto = INSTRUMENTS.filter((i) => i.category === 'crypto' && !binanceMap.has(i.symbol));
    const coinGeckoMap = missingCrypto.length
      ? await this.runProvider('coingecko', () => fetchCoinGeckoQuotes(missingCrypto))
      : new Map();

    const instruments = INSTRUMENTS.map((inst) => {
      // Provider precedence strictly respects real-time licensed feeds first, then public feeds, never fabricated
      let fresh = null;
      if (twelveMap.has(inst.symbol)) {
        fresh = twelveMap.get(inst.symbol);
      } else if (finnhubMap.has(inst.symbol)) {
        fresh = finnhubMap.get(inst.symbol);
      } else if (binanceMap.has(inst.symbol)) {
        fresh = binanceMap.get(inst.symbol);
      } else if (coinGeckoMap.has(inst.symbol)) {
        fresh = coinGeckoMap.get(inst.symbol);
      } else if (frankfurterMap.has(inst.symbol)) {
        fresh = frankfurterMap.get(inst.symbol);
      }

      if (fresh) {
        this.lastGoodQuotes.set(inst.symbol, fresh);
        return this.buildInstrumentRecord(inst, fresh, now);
      }

      // Reuse last real verified quote only if we previously fetched one (flagged honestly as stale!)
      const cached = this.lastGoodQuotes.get(inst.symbol);
      if (cached) {
        const aged = {
          ...cached,
          status: cached.status === 'Live' ? 'Delayed' : cached.status,
          statusReason: 'Using last verified cached quote while live feed reconnects.'
        };
        const rec = this.buildInstrumentRecord(inst, aged, now);
        rec.stale = true;
        return rec;
      }

      return this.buildInstrumentRecord(inst, null, now);
    });

    const statusCounts = instruments.reduce((acc, item) => {
      acc[item.status] = (acc[item.status] || 0) + 1;
      return acc;
    }, {});

    const snapshot = {
      updatedAt: now.toISOString(),
      categories: MARKET_CATEGORIES,
      instruments,
      summary: {
        total: instruments.length,
        available: instruments.filter((i) => i.price !== null).length,
        statusCounts
      },
      providers: this.providerHealth
    };

    this.cache.set(SNAPSHOT_KEY, snapshot, env.marketCacheTtlMs);
    return snapshot;
  }

  async getSnapshot({ category, search } = {}) {
    const cached = this.cache.get(SNAPSHOT_KEY);
    let snapshot;
    if (cached && !cached.isExpired) {
      snapshot = cached.value;
    } else if (cached) {
      // Workers do not rely on process-held background timers; refresh inside the current request.
      snapshot = await this.refreshSnapshot();
    } else {
      snapshot = await this.refreshSnapshot();
    }

    let list = snapshot.instruments;
    if (category && category !== 'all') {
      list = list.filter((i) => i.category === category.toLowerCase());
    }
    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (i) =>
          i.symbol.toLowerCase().includes(q) ||
          i.displayName.toLowerCase().includes(q) ||
          i.category.toLowerCase().includes(q)
      );
    }

    return {
      ...snapshot,
      instruments: list
    };
  }

  async getInstrument(identifier) {
    const inst = findInstrument(identifier);
    if (!inst) return null;
    const snap = await this.getSnapshot();
    return snap.instruments.find((i) => i.symbol === inst.symbol) || null;
  }

  async getHistory(identifier, range = '7d') {
    const inst = findInstrument(identifier);
    if (!inst) return { found: false, history: null };

    const safeRange = ['1d', '7d', '30d', '90d'].includes(range) ? range : '7d';
    const cacheKey = `history:${inst.symbol}:${safeRange}`;
    const cached = this.cache.get(cacheKey);
    if (cached && !cached.isExpired) {
      return { found: true, instrument: inst, history: cached.value };
    }

    let history = null;
    try {
      if (env.twelveDataApiKey && inst.providers?.twelveData) {
        history = await fetchTwelveDataHistory(inst, safeRange);
      }
      if (!history && env.finnhubApiKey && inst.providers?.finnhub) {
        history = await fetchFinnhubHistory(inst, safeRange);
      }
      if (!history && inst.providers?.binance) {
        history = await fetchBinanceHistory(inst, safeRange);
      }
      if (!history && inst.providers?.coingecko) {
        history = await fetchCoinGeckoHistory(inst, safeRange);
      }
      if (!history && inst.providers?.frankfurter) {
        history = await fetchFrankfurterHistory(inst, safeRange);
      }
    } catch (err) {
      logger.warn(`History fetch failed for ${inst.symbol}`, { error: err.message });
    }

    if (history) {
      this.cache.set(cacheKey, history, env.historyCacheTtlMs);
      return { found: true, instrument: inst, history };
    }

    return {
      found: true,
      instrument: inst,
      history: {
        source: null,
        status: 'Unavailable',
        range: safeRange,
        note: this.missingProviderMessage(inst),
        points: []
      }
    };
  }
}

export const marketService = new MarketService();
