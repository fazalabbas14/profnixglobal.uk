'use client';

import { useEffect, useState } from 'react';
import { Link, useParams } from '@/src/lib/router-compat';
import { ArrowLeft, AlertCircle, Clock, ShieldCheck } from 'lucide-react';
import { useSeo } from '../hooks/useSeo.js';
import { StatusBadge } from '../components/ui/StatusBadge.jsx';
import { PriceChart } from '../components/markets/PriceChart.jsx';
import {
  formatPrice,
  formatSigned,
  formatPercent,
  formatCompactCurrency,
  formatTimestamp,
  categoryLabel
} from '../utils/format.js';

export function MarketDetailPage() {
  const { symbol } = useParams();
  const [state, setState] = useState({ loading: true, data: null, error: null });

  useEffect(() => {
    let active = true;
    setState({ loading: true, data: null, error: null });
    fetch(`/api/markets/${encodeURIComponent(symbol || '')}`, {
      headers: { Accept: 'application/json' }
    })
      .then(async (res) => {
        if (!res.ok) throw new Error(res.status === 404 ? 'Instrument not found.' : `HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (active) setState({ loading: false, data: json, error: null });
      })
      .catch((err) => {
        if (active) setState({ loading: false, data: null, error: err.message });
      });

    return () => {
      active = false;
    };
  }, [symbol]);

  const inst = state.data;

  useSeo({
    title: inst ? `${inst.symbol} — ${inst.displayName}` : 'Instrument Details',
    description: inst ? inst.description : 'Detailed instrument quote, historical chart, and attribution.'
  });

  if (state.loading) {
    return (
      <section className="section-tight">
        <div className="container">
          <div className="skeleton" style={{ width: 280, height: 34, marginBottom: 18 }} />
          <div className="skeleton" style={{ width: '100%', height: 380 }} />
        </div>
      </section>
    );
  }

  if (state.error || !inst) {
    return (
      <section className="section">
        <div className="container" style={{ maxWidth: 640 }}>
          <div className="alert alert-error">
            <AlertCircle size={20} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Unable to load instrument:</strong> {state.error || 'Instrument not found.'}
            </div>
          </div>
          <Link to="/markets" className="btn btn-navy" style={{ marginTop: 20 }}>
            <ArrowLeft size={16} /> Back to Markets
          </Link>
        </div>
      </section>
    );
  }

  const trendClass =
    inst.changePercent > 0 ? 'up' : inst.changePercent < 0 ? 'down' : 'flat';

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <Link
            to="/markets"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              color: '#b4d2cd',
              fontSize: '0.88rem',
              marginBottom: 18
            }}
          >
            <ArrowLeft size={15} /> All Markets
          </Link>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, marginBottom: 12 }}>
            <span className="inst-cat-chip" style={{ background: 'rgba(255,255,255,0.1)', color: '#e2e8f0', borderColor: 'rgba(255,255,255,0.18)' }}>
              {categoryLabel(inst.category)}
            </span>
            <StatusBadge status={inst.status} title={inst.statusReason} />
          </div>

          <h1>
            {inst.symbol}{' '}
            <span style={{ fontWeight: 400, color: '#9ab9b4', fontSize: '0.58em' }}>
              {inst.displayName}
            </span>
          </h1>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: 16, marginTop: 22 }}>
            <span className="mono" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#ffffff' }}>
              {inst.price !== null ? formatPrice(inst.price, inst.digits) : '—'}
            </span>
            <span className="mono" style={{ fontSize: '0.92rem', color: '#9ab9b4' }}>{inst.unit}</span>
            {inst.changePercent !== null && (
              <span className={`trend-pill ${trendClass}`}>
                {formatSigned(inst.change, inst.digits)} ({formatPercent(inst.changePercent)})
              </span>
            )}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="card" style={{ marginBottom: 24 }}>
            <PriceChart symbol={inst.symbol} slug={inst.slug} digits={inst.digits} unit={inst.unit} />
          </div>

          <div className="grid-4" style={{ marginBottom: 24 }}>
            {[
              { label: 'Previous Close', value: formatPrice(inst.previousClose, inst.digits) },
              { label: '24h High', value: formatPrice(inst.high24h, inst.digits) },
              { label: '24h Low', value: formatPrice(inst.low24h, inst.digits) },
              { label: 'Bid / Ask', value: inst.bid && inst.ask ? `${formatPrice(inst.bid, inst.digits)} / ${formatPrice(inst.ask, inst.digits)}` : '—' },
              { label: 'Quote Volume', value: inst.volume ? formatCompactCurrency(inst.volume) : '—' },
              { label: 'Market Cap', value: inst.marketCap ? formatCompactCurrency(inst.marketCap) : '—' },
              { label: 'Session Schedule', value: inst.tradingSession },
              { label: 'Data Source', value: inst.source || 'Contact Desk' }
            ].map((stat) => (
              <div key={stat.label} className="card" style={{ padding: 18 }}>
                <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
                  {stat.label}
                </div>
                <div className="mono" style={{ marginTop: 6, fontSize: '1.02rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          <div className="grid-2">
            <div className="card">
              <h2 style={{ fontSize: '1.25rem', marginBottom: 10 }}>Instrument Overview</h2>
              <p style={{ color: 'var(--ink-secondary)', lineHeight: 1.7 }}>{inst.description}</p>
              <div style={{ marginTop: 18 }}>
                <Link to="/contact?topic=Global+Markets+Brokerage" className="btn btn-primary btn-sm">
                  Book Consultation on {inst.symbol}
                </Link>
              </div>
            </div>

            <div className="card">
              <h2 style={{ fontSize: '1.25rem', marginBottom: 12 }}>Pricing Status &amp; Timing</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <Clock size={16} color="#0d9488" style={{ marginTop: 3, flexShrink: 0 }} />
                  <span><strong>Quote Timestamp:</strong> {formatTimestamp(inst.timestamp)}</span>
                </div>
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <ShieldCheck size={16} color="#059669" style={{ marginTop: 3, flexShrink: 0 }} />
                  <span><strong>Status Detail:</strong> {inst.statusReason}</span>
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', paddingTop: 6 }}>
                  Session state: {inst.sessionNote}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
