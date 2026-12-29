'use client';

import { useEffect, useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { AlertCircle, Clock } from 'lucide-react';
import { formatPrice, formatTimestamp } from '../../utils/format.js';
import { StatusBadge } from '../ui/StatusBadge.jsx';

const RANGES = ['1d', '7d', '30d', '90d'];

export function PriceChart({ symbol, slug, digits = 2, unit = '', compact = false }) {
  const [range, setRange] = useState('7d');
  const [state, setState] = useState({ loading: true, data: null, error: null });

  useEffect(() => {
    let active = true;
    setState({ loading: true, data: null, error: null });

    const target = encodeURIComponent(slug || symbol);
    fetch(`/api/markets/${target}/history?range=${range}`, {
      headers: { Accept: 'application/json' }
    })
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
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
  }, [symbol, slug, range]);

  const points = state.data?.points || [];
  const firstPrice = points[0]?.close;
  const lastPrice = points[points.length - 1]?.close;
  const isPositive =
    Number.isFinite(firstPrice) && Number.isFinite(lastPrice) ? lastPrice >= firstPrice : true;
  const strokeColor = isPositive ? '#059669' : '#be123c';
  const fillId = `grad-${(slug || symbol).replace(/[^a-zA-Z0-9]/g, '')}-${range}`;

  const chartData = points.map((p) => ({
    ...p,
    label:
      range === '1d'
        ? p.timestamp.slice(11, 16)
        : p.timestamp.slice(5, 10)
  }));

  return (
    <div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          marginBottom: 14
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--ink-primary)' }}>
            Historical Trend
          </span>
          {state.data?.status && <StatusBadge status={state.data.status} />}
          {state.data?.source && (
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
              Source: {state.data.source}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', gap: 6 }} role="tablist" aria-label="Chart timeframe">
          {RANGES.map((r) => (
            <button
              key={r}
              type="button"
              role="tab"
              aria-selected={range === r}
              className={`tab-btn ${range === r ? 'active' : ''}`}
              style={{ padding: '5px 11px', fontSize: '0.76rem', fontFamily: 'var(--font-mono)' }}
              onClick={() => setRange(r)}
            >
              {r.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div
        style={{
          height: compact ? 240 : 320,
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
          padding: '16px 12px 10px 6px',
          background: '#fcfdff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {state.loading ? (
          <div style={{ width: '92%', height: '82%' }} className="skeleton" aria-label="Loading chart" />
        ) : state.error ? (
          <div className="alert alert-error" style={{ maxWidth: 460 }}>
            <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>Unable to load historical data ({state.error}). Try refreshing shortly.</span>
          </div>
        ) : chartData.length === 0 ? (
          <div style={{ textAlign: 'center', maxWidth: 440, padding: 16 }}>
            <Clock size={24} color="#64748b" style={{ margin: '0 auto 10px' }} />
            <p style={{ fontWeight: 700, color: 'var(--ink-primary)', marginBottom: 6 }}>
              Historical Series Unavailable
            </p>
            <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
              {state.data?.note ||
                'Historical chart data is currently unavailable for this instrument. Contact our brokerage desk for detailed historical reports.'}
            </p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 6, right: 12, left: 6, bottom: 2 }}>
              <defs>
                <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={strokeColor} stopOpacity={0.22} />
                  <stop offset="95%" stopColor={strokeColor} stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5eaf1" vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 11, fill: '#64748b', fontFamily: 'IBM Plex Mono' }}
                axisLine={false}
                tickLine={false}
                minTickGap={24}
              />
              <YAxis
                domain={['auto', 'auto']}
                tick={{ fontSize: 11, fill: '#64748b', fontFamily: 'IBM Plex Mono' }}
                axisLine={false}
                tickLine={false}
                width={68}
                tickFormatter={(val) => formatPrice(val, digits > 3 ? 4 : 2)}
              />
              <Tooltip
                contentStyle={{
                  background: '#051715',
                  border: '1px solid rgba(42,245,184,0.24)',
                  borderRadius: 10,
                  color: '#f5fbfa',
                  fontSize: 12,
                  fontFamily: 'IBM Plex Mono'
                }}
                labelFormatter={(_, payload) =>
                  payload?.[0]?.payload?.timestamp
                    ? formatTimestamp(payload[0].payload.timestamp)
                    : ''
                }
                formatter={(val) => [`${formatPrice(val, digits)} ${unit}`.trim(), 'Close']}
              />
              <Area
                type="monotone"
                dataKey="close"
                stroke={strokeColor}
                strokeWidth={2.2}
                fillOpacity={1}
                fill={`url(#${fillId})`}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>

      {state.data?.note && chartData.length > 0 && (
        <p style={{ marginTop: 8, fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
          {state.data.note}
        </p>
      )}
    </div>
  );
}
