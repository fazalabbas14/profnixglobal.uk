'use client';

import { createContext, useContext } from 'react';
import { useMarkets } from './useMarkets.js';

const MarketContext = createContext(null);

export function MarketProvider({ children }) {
  const markets = useMarkets();
  return <MarketContext.Provider value={markets}>{children}</MarketContext.Provider>;
}

export function useMarketData() {
  const value = useContext(MarketContext);
  if (!value) throw new Error('useMarketData must be used inside MarketProvider.');
  return value;
}
