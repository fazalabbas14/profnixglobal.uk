/**
 * Canonical instrument metadata catalog for Profnix Global.
 * STRICT RULE: Contains NO prices, NO historical numbers, and NO fabricated values.
 * All numeric market data must originate from verified live/delayed/reference providers.
 */
export const MARKET_CATEGORIES = [
  { id: 'all', label: 'All Markets' },
  { id: 'forex', label: 'Forex' },
  { id: 'metals', label: 'Precious Metals' },
  { id: 'energy', label: 'Energy' },
  { id: 'indices', label: 'Indices' },
  { id: 'shares', label: 'Shares' },
  { id: 'crypto', label: 'Crypto' }
];

export const INSTRUMENTS = [
  // ---- FOREX ----
  {
    symbol: 'EUR/USD',
    slug: 'EUR-USD',
    displayName: 'Euro / US Dollar',
    category: 'forex',
    base: 'EUR',
    quote: 'USD',
    unit: 'USD',
    digits: 5,
    description: 'The most liquid foreign exchange pair globally, reflecting monetary policy divergence between the ECB and the Federal Reserve.',
    tradingSession: '24/5 OTC Global FX',
    providers: { frankfurter: { base: 'EUR', target: 'USD' }, twelveData: 'EUR/USD', finnhub: 'OANDA:EUR_USD' }
  },
  {
    symbol: 'GBP/USD',
    slug: 'GBP-USD',
    displayName: 'British Pound / US Dollar',
    category: 'forex',
    base: 'GBP',
    quote: 'USD',
    unit: 'USD',
    digits: 5,
    description: 'Sterling against the US dollar, heavily watched around Bank of England and Federal Reserve policy decisions.',
    tradingSession: '24/5 OTC Global FX',
    providers: { frankfurter: { base: 'GBP', target: 'USD' }, twelveData: 'GBP/USD', finnhub: 'OANDA:GBP_USD' }
  },
  {
    symbol: 'USD/JPY',
    slug: 'USD-JPY',
    displayName: 'US Dollar / Japanese Yen',
    category: 'forex',
    base: 'USD',
    quote: 'JPY',
    unit: 'JPY',
    digits: 3,
    description: 'Benchmark Asia-Pacific currency pair closely sensitive to US Treasury yields and Bank of Japan guidance.',
    tradingSession: '24/5 OTC Global FX',
    providers: { frankfurter: { base: 'USD', target: 'JPY' }, twelveData: 'USD/JPY', finnhub: 'OANDA:USD_JPY' }
  },
  {
    symbol: 'USD/CHF',
    slug: 'USD-CHF',
    displayName: 'US Dollar / Swiss Franc',
    category: 'forex',
    base: 'USD',
    quote: 'CHF',
    unit: 'CHF',
    digits: 5,
    description: 'Major safe-haven currency cross pairing the US dollar with the Swiss franc.',
    tradingSession: '24/5 OTC Global FX',
    providers: { frankfurter: { base: 'USD', target: 'CHF' }, twelveData: 'USD/CHF', finnhub: 'OANDA:USD_CHF' }
  },
  {
    symbol: 'AUD/USD',
    slug: 'AUD-USD',
    displayName: 'Australian Dollar / US Dollar',
    category: 'forex',
    base: 'AUD',
    quote: 'USD',
    unit: 'USD',
    digits: 5,
    description: 'Commodity-linked major pair influenced by industrial metals demand and RBA policy.',
    tradingSession: '24/5 OTC Global FX',
    providers: { frankfurter: { base: 'AUD', target: 'USD' }, twelveData: 'AUD/USD', finnhub: 'OANDA:AUD_USD' }
  },
  {
    symbol: 'USD/CAD',
    slug: 'USD-CAD',
    displayName: 'US Dollar / Canadian Dollar',
    category: 'forex',
    base: 'USD',
    quote: 'CAD',
    unit: 'CAD',
    digits: 5,
    description: 'North American FX pair with historical correlation to North American energy benchmarks.',
    tradingSession: '24/5 OTC Global FX',
    providers: { frankfurter: { base: 'USD', target: 'CAD' }, twelveData: 'USD/CAD', finnhub: 'OANDA:USD_CAD' }
  },
  {
    symbol: 'EUR/GBP',
    slug: 'EUR-GBP',
    displayName: 'Euro / British Pound',
    category: 'forex',
    base: 'EUR',
    quote: 'GBP',
    unit: 'GBP',
    digits: 5,
    description: 'European regional benchmark comparing eurozone and UK economic fundamentals.',
    tradingSession: '24/5 OTC Global FX',
    providers: { frankfurter: { base: 'EUR', target: 'GBP' }, twelveData: 'EUR/GBP', finnhub: 'OANDA:EUR_GBP' }
  },

  // ---- PRECIOUS METALS ----
  {
    symbol: 'XAU/USD',
    slug: 'XAU-USD',
    displayName: 'Gold Spot (USD)',
    category: 'metals',
    base: 'XAU',
    quote: 'USD',
    unit: 'USD/oz',
    digits: 2,
    description: 'Spot gold quoted in US dollars per troy ounce, widely tracked as a macro store-of-value benchmark.',
    tradingSession: '23/5 Global Bullion',
    providers: { twelveData: 'XAU/USD', finnhub: 'OANDA:XAU_USD' }
  },
  {
    symbol: 'XAG/USD',
    slug: 'XAG-USD',
    displayName: 'Silver Spot (USD)',
    category: 'metals',
    base: 'XAG',
    quote: 'USD',
    unit: 'USD/oz',
    digits: 3,
    description: 'Spot silver combining precious-metal sensitivity with broad industrial electronics demand.',
    tradingSession: '23/5 Global Bullion',
    providers: { twelveData: 'XAG/USD', finnhub: 'OANDA:XAG_USD' }
  },
  {
    symbol: 'XPT/USD',
    slug: 'XPT-USD',
    displayName: 'Platinum Spot (USD)',
    category: 'metals',
    base: 'XPT',
    quote: 'USD',
    unit: 'USD/oz',
    digits: 2,
    description: 'Industrial and precious metal priced in US dollars per troy ounce.',
    tradingSession: '23/5 Global Bullion',
    providers: { twelveData: 'XPT/USD', finnhub: 'OANDA:XPT_USD' }
  },

  // ---- ENERGY ----
  {
    symbol: 'WTI/USD',
    slug: 'WTI-USD',
    displayName: 'WTI Crude Oil',
    category: 'energy',
    base: 'WTI',
    quote: 'USD',
    unit: 'USD/bbl',
    digits: 2,
    description: 'West Texas Intermediate crude oil benchmark for North American refining and global pricing.',
    tradingSession: '23/5 NYMEX Reference',
    providers: { twelveData: 'WTI/USD' }
  },
  {
    symbol: 'BRENT/USD',
    slug: 'BRENT-USD',
    displayName: 'Brent Crude Oil',
    category: 'energy',
    base: 'BRENT',
    quote: 'USD',
    unit: 'USD/bbl',
    digits: 2,
    description: 'International seaborne crude benchmark pricing approximately two-thirds of global oil contracts.',
    tradingSession: '23/5 ICE Reference',
    providers: { twelveData: 'BRENT/USD' }
  },
  {
    symbol: 'NATGAS/USD',
    slug: 'NATGAS-USD',
    displayName: 'Natural Gas',
    category: 'energy',
    base: 'NATGAS',
    quote: 'USD',
    unit: 'USD/MMBtu',
    digits: 3,
    description: 'Henry Hub natural gas benchmark closely tied to seasonal power generation and storage reports.',
    tradingSession: '23/5 NYMEX Reference',
    providers: { twelveData: 'NG/USD' }
  },

  // ---- INDICES ----
  {
    symbol: 'SPX',
    slug: 'SPX',
    displayName: 'S&P 500 Index',
    category: 'indices',
    base: 'SPX',
    quote: 'PTS',
    unit: 'pts',
    digits: 2,
    description: 'Broad capitalization-weighted index tracking 500 leading US publicly traded corporations.',
    tradingSession: 'Mon–Fri US Cash Session',
    providers: { twelveData: 'SPX', finnhub: '^GSPC' }
  },
  {
    symbol: 'NDX',
    slug: 'NDX',
    displayName: 'NASDAQ 100 Index',
    category: 'indices',
    base: 'NDX',
    quote: 'PTS',
    unit: 'pts',
    digits: 2,
    description: 'Index of 100 largest non-financial companies listed on the Nasdaq Stock Market.',
    tradingSession: 'Mon–Fri US Cash Session',
    providers: { twelveData: 'NDX', finnhub: '^NDX' }
  },
  {
    symbol: 'DJI',
    slug: 'DJI',
    displayName: 'Dow Jones Industrial Avg',
    category: 'indices',
    base: 'DJI',
    quote: 'PTS',
    unit: 'pts',
    digits: 2,
    description: 'Price-weighted benchmark comprising 30 prominent US blue-chip enterprises.',
    tradingSession: 'Mon–Fri US Cash Session',
    providers: { twelveData: 'DJI', finnhub: '^DJI' }
  },
  {
    symbol: 'FTSE',
    slug: 'FTSE',
    displayName: 'FTSE 100 Index',
    category: 'indices',
    base: 'FTSE',
    quote: 'PTS',
    unit: 'pts',
    digits: 2,
    description: 'Flagship London Stock Exchange index tracking the 100 largest UK-listed firms by market cap.',
    tradingSession: 'Mon–Fri London Session',
    providers: { twelveData: 'FTSE', finnhub: '^FTSE' }
  },

  // ---- SHARES ----
  {
    symbol: 'AAPL',
    slug: 'AAPL',
    displayName: 'Apple Inc.',
    category: 'shares',
    base: 'AAPL',
    quote: 'USD',
    unit: 'USD',
    digits: 2,
    description: 'Consumer technology, silicon, and digital services leader listed on NASDAQ.',
    tradingSession: 'Mon–Fri 14:30–21:00 UTC',
    providers: { finnhub: 'AAPL', twelveData: 'AAPL' }
  },
  {
    symbol: 'MSFT',
    slug: 'MSFT',
    displayName: 'Microsoft Corporation',
    category: 'shares',
    base: 'MSFT',
    quote: 'USD',
    unit: 'USD',
    digits: 2,
    description: 'Enterprise cloud, software, and AI infrastructure provider listed on NASDAQ.',
    tradingSession: 'Mon–Fri 14:30–21:00 UTC',
    providers: { finnhub: 'MSFT', twelveData: 'MSFT' }
  },
  {
    symbol: 'NVDA',
    slug: 'NVDA',
    displayName: 'NVIDIA Corporation',
    category: 'shares',
    base: 'NVDA',
    quote: 'USD',
    unit: 'USD',
    digits: 2,
    description: 'Accelerated computing and semiconductor architecture leader listed on NASDAQ.',
    tradingSession: 'Mon–Fri 14:30–21:00 UTC',
    providers: { finnhub: 'NVDA', twelveData: 'NVDA' }
  },
  {
    symbol: 'AMZN',
    slug: 'AMZN',
    displayName: 'Amazon.com Inc.',
    category: 'shares',
    base: 'AMZN',
    quote: 'USD',
    unit: 'USD',
    digits: 2,
    description: 'Global cloud computing (AWS), logistics, and digital commerce group listed on NASDAQ.',
    tradingSession: 'Mon–Fri 14:30–21:00 UTC',
    providers: { finnhub: 'AMZN', twelveData: 'AMZN' }
  },
  {
    symbol: 'GOOGL',
    slug: 'GOOGL',
    displayName: 'Alphabet Inc.',
    category: 'shares',
    base: 'GOOGL',
    quote: 'USD',
    unit: 'USD',
    digits: 2,
    description: 'Global information, digital advertising, and cloud computing group listed on NASDAQ.',
    tradingSession: 'Mon–Fri 14:30–21:00 UTC',
    providers: { finnhub: 'GOOGL', twelveData: 'GOOGL' }
  },

  // ---- CRYPTOCURRENCY ----
  {
    symbol: 'BTC/USD',
    slug: 'BTC-USD',
    displayName: 'Bitcoin',
    category: 'crypto',
    base: 'BTC',
    quote: 'USD',
    unit: 'USD',
    digits: 2,
    description: 'Decentralized digital asset network with fixed 21M supply schedule, trading 24/7 globally.',
    tradingSession: '24/7 Global Spot',
    providers: { binance: 'BTCUSDT', coingecko: 'bitcoin', twelveData: 'BTC/USD', finnhub: 'BINANCE:BTCUSDT' }
  },
  {
    symbol: 'ETH/USD',
    slug: 'ETH-USD',
    displayName: 'Ethereum',
    category: 'crypto',
    base: 'ETH',
    quote: 'USD',
    unit: 'USD',
    digits: 2,
    description: 'Leading programmable smart-contract network underpinning decentralized finance and tokenization.',
    tradingSession: '24/7 Global Spot',
    providers: { binance: 'ETHUSDT', coingecko: 'ethereum', twelveData: 'ETH/USD', finnhub: 'BINANCE:ETHUSDT' }
  },
  {
    symbol: 'SOL/USD',
    slug: 'SOL-USD',
    displayName: 'Solana',
    category: 'crypto',
    base: 'SOL',
    quote: 'USD',
    unit: 'USD',
    digits: 2,
    description: 'High-throughput Layer-1 blockchain network designed for low-latency settlement and applications.',
    tradingSession: '24/7 Global Spot',
    providers: { binance: 'SOLUSDT', coingecko: 'solana', twelveData: 'SOL/USD', finnhub: 'BINANCE:SOLUSDT' }
  },
  {
    symbol: 'XRP/USD',
    slug: 'XRP-USD',
    displayName: 'XRP',
    category: 'crypto',
    base: 'XRP',
    quote: 'USD',
    unit: 'USD',
    digits: 4,
    description: 'Digital asset built for cross-border settlement rails and institutional liquidity corridors.',
    tradingSession: '24/7 Global Spot',
    providers: { binance: 'XRPUSDT', coingecko: 'ripple', twelveData: 'XRP/USD', finnhub: 'BINANCE:XRPUSDT' }
  },
  {
    symbol: 'BNB/USD',
    slug: 'BNB-USD',
    displayName: 'BNB',
    category: 'crypto',
    base: 'BNB',
    quote: 'USD',
    unit: 'USD',
    digits: 2,
    description: 'Native utility and gas token across the BNB Chain smart-contract ecosystem.',
    tradingSession: '24/7 Global Spot',
    providers: { binance: 'BNBUSDT', coingecko: 'binancecoin' }
  },
  {
    symbol: 'ADA/USD',
    slug: 'ADA-USD',
    displayName: 'Cardano',
    category: 'crypto',
    base: 'ADA',
    quote: 'USD',
    unit: 'USD',
    digits: 4,
    description: 'Proof-of-stake blockchain platform built through peer-reviewed engineering specifications.',
    tradingSession: '24/7 Global Spot',
    providers: { binance: 'ADAUSDT', coingecko: 'cardano' }
  }
];

export function findInstrument(identifier) {
  if (!identifier) return null;
  const decoded = decodeURIComponent(identifier).trim().toUpperCase();
  return (
    INSTRUMENTS.find(
      (item) =>
        item.symbol.toUpperCase() === decoded ||
        item.slug.toUpperCase() === decoded ||
        item.symbol.replace('/', '').toUpperCase() === decoded.replace('-', '').replace('/', '')
    ) || null
  );
}
