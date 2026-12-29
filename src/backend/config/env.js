function toBool(value, fallback = false) {
  if (value === undefined || value === '') return fallback;
  return String(value).toLowerCase() === 'true' || value === '1';
}
function toInt(value, fallback, min = 0) {
  const parsed = Number.parseInt(String(value ?? ''), 10);
  return Number.isFinite(parsed) && parsed >= min ? parsed : fallback;
}
function normalizeTier(value, fallback = 'delayed') {
  const clean = String(value || '').toLowerCase();
  return ['live', 'delayed', 'reference'].includes(clean) ? clean : fallback;
}

export const env = {};

/** Populate from Wrangler bindings for this Worker environment. */
export function configureEnv(source = {}) {
  const get = (key, fallback = '') => source[key] ?? (typeof process !== 'undefined' ? process.env?.[key] : undefined) ?? fallback;
  const cleanUrl = (key, fallback) => String(get(key, fallback)).replace(/\/+$/, '');

  Object.assign(env, {
    nodeEnv: get('NODE_ENV', 'production'),
    isProd: get('NODE_ENV', 'production') === 'production',
    rateLimitWindowMs: toInt(get('RATE_LIMIT_WINDOW_MS'), 60_000, 1000),
    rateLimitMax: toInt(get('RATE_LIMIT_MAX'), 120, 10),
    contactRateLimitMax: toInt(get('CONTACT_RATE_LIMIT_MAX'), 6, 1),
    marketRefreshIntervalMs: toInt(get('MARKET_REFRESH_INTERVAL_MS'), 20_000, 5_000),
    marketCacheTtlMs: toInt(get('MARKET_CACHE_TTL_MS'), 15_000, 5_000),
    historyCacheTtlMs: toInt(get('HISTORY_CACHE_TTL_MS'), 300_000, 30_000),
    requestTimeoutMs: toInt(get('REQUEST_TIMEOUT_MS'), 8_000, 1_500),
    enableBinancePublic: toBool(get('ENABLE_BINANCE_PUBLIC'), true),
    enableCoinGeckoPublic: toBool(get('ENABLE_COINGECKO_PUBLIC'), true),
    enableFrankfurterEcb: toBool(get('ENABLE_FRANKFURTER_ECB'), true),
    binanceBaseUrl: cleanUrl('BINANCE_BASE_URL', 'https://api.binance.com'),
    coingeckoBaseUrl: cleanUrl('COINGECKO_BASE_URL', 'https://api.coingecko.com/api/v3'),
    frankfurterBaseUrl: cleanUrl('FRANKFURTER_BASE_URL', 'https://api.frankfurter.app'),
    twelveDataApiKey: String(get('TWELVE_DATA_API_KEY')).trim(),
    twelveDataBaseUrl: cleanUrl('TWELVE_DATA_BASE_URL', 'https://api.twelvedata.com'),
    twelveDataTier: normalizeTier(get('TWELVE_DATA_TIER'), 'delayed'),
    finnhubApiKey: String(get('FINNHUB_API_KEY')).trim(),
    finnhubBaseUrl: cleanUrl('FINNHUB_BASE_URL', 'https://finnhub.io/api/v1'),
    finnhubTier: normalizeTier(get('FINNHUB_TIER'), 'delayed'),
    smtp: {
      host: String(get('SMTP_HOST', 'smtp.hostinger.com')).trim(),
      port: toInt(get('SMTP_PORT'), 465, 1),
      secure: true,
      user: String(get('SMTP_USER', 'support@profnixglobal.uk')).trim(),
      pass: String(get('SMTP_PASS')).trim(),
      from: String(get('SMTP_FROM', 'Profnix Global <support@profnixglobal.uk>')).trim(),
      recipient: String(get('CONTACT_RECIPIENT_EMAIL', 'support@profnixglobal.uk')).trim()
    }
  });
  return env;
}

// Works in local Next.js development; Worker routes call configureEnv again with Wrangler bindings.
configureEnv(typeof process !== 'undefined' ? process.env : {});
