'use client';

import { useEffect } from 'react';
import { Link } from '@/src/lib/router-compat';
import { X, ArrowUpRight, Info } from 'lucide-react';
import { StatusBadge } from '../ui/StatusBadge.jsx';
import { PriceChart } from './PriceChart.jsx';
import {
  formatPrice,
  formatSigned,
  formatPercent,
  formatCompactCurrency,
  formatTimestamp,
  categoryLabel
} from '../../utils/format.js';

export function InstrumentModal({ instrument, onClose }) {
  useEffect(() => {
    if (!instrument) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [instrument, onClose]);

  if (!instrument) return null;

  const trendClass =
    instrument.changePercent > 0
      ? 'up'
      : instrument.changePercent < 0
        ? 'down'
        : 'flat';

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inst-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 16,
            marginBottom: 20
          }}
        >
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
              <span className="inst-cat-chip">{categoryLabel(instrument.category)}</span>
              <StatusBadge status={instrument.status} title={instrument.statusReason} />
            </div>
            <h2 id="inst-modal-title" style={{ marginTop: 10, fontSize: '1.75rem' }}>
              {instrument.symbol}{' '}
              <span style={{ fontWeight: 500, color: 'var(--ink-muted)', fontSize: '1.05rem' }}>
                {instrument.displayName}
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close instrument details"
            className="btn btn-outline btn-sm"
            style={{ padding: 8 }}
          >
            <X size={18} />
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'baseline',
            gap: 14,
            padding: '16px 20px',
            borderRadius: 'var(--radius-lg)',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            marginBottom: 20
          }}
        >
          <span className="mono" style={{ fontSize: '1.9rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
            {instrument.price !== null ? formatPrice(instrument.price, instrument.digits) : '—'}
          </span>
          <span className="mono" style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
            {instrument.unit}
          </span>
          {instrument.changePercent !== null && (
            <span className={`trend-pill ${trendClass}`}>
              {formatSigned(instrument.change, instrument.digits)} ({formatPercent(instrument.changePercent)})
            </span>
          )}
          <span className="mono" style={{ marginLeft: 'auto', fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
            {formatTimestamp(instrument.timestamp)}
          </span>
        </div>

        <PriceChart
          symbol={instrument.symbol}
          slug={instrument.slug}
          digits={instrument.digits}
          unit={instrument.unit}
          compact
        />

        <div className="grid-4" style={{ marginTop: 20, gap: 12 }}>
          {[
            { label: 'Previous Close', val: formatPrice(instrument.previousClose, instrument.digits) },
            { label: '24h High', val: formatPrice(instrument.high24h, instrument.digits) },
            { label: '24h Low', val: formatPrice(instrument.low24h, instrument.digits) },
            {
              label: instrument.volume ? 'Quote Volume' : 'Trading Session',
              val: instrument.volume ? formatCompactCurrency(instrument.volume) : instrument.tradingSession
            }
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                padding: '12px 14px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
                background: '#ffffff'
              }}
            >
              <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
                {stat.label}
              </div>
              <div className="mono" style={{ marginTop: 4, fontSize: '0.9rem', fontWeight: 600, color: 'var(--ink-primary)' }}>
                {stat.val}
              </div>
            </div>
          ))}
        </div>

        <p style={{ marginTop: 18, fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
          {instrument.description}
        </p>

        <div className="alert alert-info" style={{ marginTop: 16 }}>
          <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
          <div style={{ fontSize: '0.82rem' }}>
            <strong>Source:</strong> {instrument.source || 'Unavailable'} •{' '}
            {instrument.statusReason}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginTop: 22 }}>
          <Link
            to={`/markets/${instrument.slug}`}
            className="btn btn-outline btn-sm"
            onClick={onClose}
          >
            Open Full Market Page
            <ArrowUpRight size={15} />
          </Link>
          <Link
            to="/contact?topic=Global+Markets+Brokerage"
            className="btn btn-primary btn-sm"
            onClick={onClose}
          >
            Discuss {instrument.symbol} With Desk
          </Link>
        </div>
      </div>
    </div>
  );
}
