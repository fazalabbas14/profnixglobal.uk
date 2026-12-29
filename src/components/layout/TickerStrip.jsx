'use client';

import { Link } from '@/src/lib/router-compat';
import { Radio } from 'lucide-react';
import { formatPrice, formatPercent } from '../../utils/format.js';

export function TickerStrip({ instruments = [], connection }) {
  // Show ONLY verified instruments with real numeric prices, mixing Live crypto + Reference FX
  const rank = { Live: 0, Delayed: 1, Reference: 2, 'Market Closed': 3, Unavailable: 4 };
  const liveFirst = instruments
    .filter((i) => i.price !== null)
    .sort((a, b) => (rank[a.status] ?? 5) - (rank[b.status] ?? 5));
  const priced = [
    ...liveFirst.filter((i) => i.category === 'crypto').slice(0, 4),
    ...liveFirst.filter((i) => i.category === 'forex').slice(0, 4),
    ...liveFirst.filter((i) => i.category !== 'crypto' && i.category !== 'forex').slice(0, 4)
  ].slice(0, 8);

  return (
    <div className="ticker-strip" role="region" aria-label="Market snapshot bar">
      <div className="ticker-inner">
        <span className="ticker-label">
          <Radio size={12} aria-hidden="true" />
          {connection === 'sse' ? 'Markets Live' : connection === 'polling' ? 'Auto Sync' : 'Market Desk'}
        </span>
        <div className="ticker-scroll">
          {priced.length === 0 ? (
            <span style={{ color: '#9ab9b4' }}>
              Live market quotes are currently updating — visit the Markets Desk for full availability.
            </span>
          ) : (
            priced.map((inst) => {
              const cls =
                inst.changePercent > 0
                  ? 'trend-up'
                  : inst.changePercent < 0
                    ? 'trend-down'
                    : 'trend-flat';
              return (
                <Link
                  key={inst.symbol}
                  to={`/markets/${inst.slug}`}
                  className="ticker-item"
                  title={`${inst.displayName} • ${inst.status} (${inst.source || 'Unknown'})`}
                >
                  <span className="ticker-sym">{inst.symbol}</span>
                  <span className="tabular">{formatPrice(inst.price, inst.digits)}</span>
                  {inst.changePercent !== null && (
                    <span className={cls} style={{ color: inst.changePercent > 0 ? '#34d399' : inst.changePercent < 0 ? '#fb7185' : '#94a3b8' }}>
                      {formatPercent(inst.changePercent)}
                    </span>
                  )}
                  <span className="ticker-tag">{inst.status}</span>
                </Link>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
