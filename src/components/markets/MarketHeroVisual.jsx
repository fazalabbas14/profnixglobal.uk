'use client';

import { Link } from '@/src/lib/router-compat';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { StatusBadge } from '../ui/StatusBadge.jsx';
import { formatPrice, formatPercent, formatShortTime } from '../../utils/format.js';

export function MarketHeroVisual({ instruments = [], loading, updatedAt, connection }) {
  // Prioritize real verified instruments (live/reference first); never invent numbers
  const sorted = [...instruments].sort((a, b) => {
    const rank = { Live: 0, Delayed: 1, Reference: 2, 'Market Closed': 3, Unavailable: 4 };
    return (rank[a.status] ?? 5) - (rank[b.status] ?? 5);
  });
  const featured = sorted.slice(0, 6);

  return (
    <div className="hero-panel" aria-label="Live market snapshot panel">
      <div className="hero-panel-head">
        <span className="hero-panel-title">Global Market Snapshot</span>
        <StatusBadge
          status={connection === 'sse' ? 'Live' : connection === 'polling' ? 'Delayed' : 'Reference'}
          title={`Transport mode: ${connection}`}
        />
      </div>

      {/* Subtle architectural line decoration */}
      <svg
        viewBox="0 0 420 46"
        style={{ width: '100%', height: 42, marginTop: 10, opacity: 0.72 }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="heroLineGrad" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#1668FF" stopOpacity="0.2" />
            <stop offset="55%" stopColor="#1668FF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#DFBE73" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <path
          d="M0 36 L44 33 L88 26 L132 30 L176 19 L220 22 L264 13 L308 18 L352 9 L420 12"
          fill="none"
          stroke="url(#heroLineGrad)"
          strokeWidth="2"
        />
        <line x1="0" y1="44" x2="420" y2="44" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      </svg>

      <div className="hero-quote-list">
        {loading
          ? Array.from({ length: 5 }).map((_, idx) => (
              <div key={idx} className="hero-quote-row">
                <span className="skeleton" style={{ width: 96, height: 18, opacity: 0.18 }} />
                <span className="skeleton" style={{ width: 72, height: 18, opacity: 0.18 }} />
                <span className="skeleton" style={{ width: 58, height: 18, opacity: 0.18 }} />
              </div>
            ))
          : featured.map((inst) => (
              <Link
                key={inst.symbol}
                to={`/markets/${inst.slug}`}
                className="hero-quote-row"
              >
                <div>
                  <div className="hero-quote-sym">{inst.symbol}</div>
                  <div className="hero-quote-name">
                    {inst.displayName} • {inst.status}
                  </div>
                </div>
                <div className="hero-quote-price">
                  {inst.price !== null ? formatPrice(inst.price, inst.digits) : '—'}
                </div>
                <div style={{ textAlign: 'right' }}>
                  {inst.changePercent !== null ? (
                    <span
                      className="mono"
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        color:
                          inst.changePercent > 0
                            ? '#34d399'
                            : inst.changePercent < 0
                              ? '#fb7185'
                              : '#94a3b8'
                      }}
                    >
                      {formatPercent(inst.changePercent)}
                    </span>
                  ) : (
                    <span className="mono" style={{ fontSize: '0.7rem', color: '#7e93ae' }}>
                      N/A
                    </span>
                  )}
                </div>
              </Link>
            ))}
      </div>

      <div className="hero-panel-foot">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <ShieldCheck size={14} color="#dfbe73" aria-hidden="true" />
          <span className="mono">
            {updatedAt ? `Sync ${formatShortTime(updatedAt)}` : 'Initializing feeds'}
          </span>
        </span>
        <Link
          to="/markets"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            color: '#dfbe73',
            fontWeight: 600
          }}
        >
          Full Markets Desk
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
