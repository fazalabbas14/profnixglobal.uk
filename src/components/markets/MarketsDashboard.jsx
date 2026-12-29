'use client';

import { useMemo, useState } from 'react';
import {
  Search,
  RefreshCw,
  ArrowUpDown,
  TrendingUp,
  TrendingDown,
  Minus,
  Radio,
  AlertCircle,
  BarChart2
} from 'lucide-react';
import { StatusBadge } from '../ui/StatusBadge.jsx';
import { InstrumentModal } from './InstrumentModal.jsx';
import {
  formatPrice,
  formatSigned,
  formatPercent,
  formatTimestamp,
  categoryLabel
} from '../../utils/format.js';

const DEFAULT_CATS = [
  { id: 'all', label: 'All Markets' },
  { id: 'forex', label: 'Forex' },
  { id: 'metals', label: 'Precious Metals' },
  { id: 'energy', label: 'Energy' },
  { id: 'indices', label: 'Indices' },
  { id: 'shares', label: 'Shares' },
  { id: 'crypto', label: 'Crypto' }
];

export function MarketsDashboard({
  instruments = [],
  categories = DEFAULT_CATS,
  loading = false,
  refreshing = false,
  error = null,
  connection = 'connecting',
  updatedAt = null,
  onRefresh,
  initialCategory = 'all',
  compact = false
}) {
  const [category, setCategory] = useState(initialCategory);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState('status');
  const [sortDir, setSortDir] = useState('asc');
  const [selected, setSelected] = useState(null);

  const cats = categories?.length ? categories : DEFAULT_CATS;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = instruments.filter((inst) => {
      if (category !== 'all' && inst.category !== category) return false;
      if (statusFilter !== 'all' && inst.status !== statusFilter) return false;
      if (q) {
        return (
          inst.symbol.toLowerCase().includes(q) ||
          inst.displayName.toLowerCase().includes(q) ||
          inst.category.toLowerCase().includes(q) ||
          (inst.source || '').toLowerCase().includes(q)
        );
      }
      return true;
    });

    const statusRank = { Live: 0, Delayed: 1, Reference: 2, 'Market Closed': 3, Unavailable: 4 };
    list.sort((a, b) => {
      let av;
      let bv;
      switch (sortKey) {
        case 'symbol':
          av = a.symbol;
          bv = b.symbol;
          break;
        case 'price':
          av = a.price ?? -Infinity;
          bv = b.price ?? -Infinity;
          break;
        case 'changePercent':
          av = a.changePercent ?? -Infinity;
          bv = b.changePercent ?? -Infinity;
          break;
        case 'timestamp':
          av = a.timestamp ? Date.parse(a.timestamp) : 0;
          bv = b.timestamp ? Date.parse(b.timestamp) : 0;
          break;
        case 'status':
        default:
          av = statusRank[a.status] ?? 9;
          bv = statusRank[b.status] ?? 9;
          break;
      }
      if (av === bv) return a.symbol.localeCompare(b.symbol);
      const cmp = typeof av === 'string' ? av.localeCompare(bv) : av - bv;
      return sortDir === 'asc' ? cmp : -cmp;
    });

    return compact ? list.slice(0, 12) : list;
  }, [instruments, category, statusFilter, search, sortKey, sortDir, compact]);

  const statusCounts = useMemo(() => {
    return instruments.reduce((acc, i) => {
      acc[i.status] = (acc[i.status] || 0) + 1;
      return acc;
    }, {});
  }, [instruments]);

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir(key === 'symbol' || key === 'status' ? 'asc' : 'desc');
    }
  };

  return (
    <>
      <div className="markets-shell">
        <div className="markets-toolbar">
          <div className="markets-toolbar-top">
            <div className="category-tabs" role="tablist" aria-label="Market categories">
              {cats.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={category === c.id}
                  className={`tab-btn ${category === c.id ? 'active' : ''}`}
                  onClick={() => setCategory(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="connection-pill" aria-live="polite">
              <Radio
                size={13}
                color={
                  connection === 'sse'
                    ? '#059669'
                    : connection === 'polling'
                      ? '#d97706'
                      : connection === 'offline'
                        ? '#be123c'
                        : '#64748b'
                }
              />
              <span>
                {connection === 'sse'
                  ? 'Live Updates'
                  : connection === 'polling'
                    ? 'Auto-Updated'
                    : connection === 'offline'
                      ? 'Reconnecting'
                      : 'Connecting...'}
              </span>
            </div>
          </div>

          <div className="markets-controls">
            <div className="search-box">
              <Search size={16} aria-hidden="true" />
              <input
                type="search"
                className="search-input"
                placeholder="Search symbol or asset name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search market instruments"
              />
            </div>

            <select
              className="select-input"
              aria-label="Filter by data status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Statuses ({instruments.length})</option>
              <option value="Live">Live ({statusCounts.Live || 0})</option>
              <option value="Delayed">Delayed ({statusCounts.Delayed || 0})</option>
              <option value="Reference">Reference ({statusCounts.Reference || 0})</option>
              <option value="Market Closed">Market Closed ({statusCounts['Market Closed'] || 0})</option>
              <option value="Unavailable">Unavailable ({statusCounts.Unavailable || 0})</option>
            </select>

            {onRefresh && (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={onRefresh}
                disabled={refreshing}
              >
                <RefreshCw
                  size={15}
                  style={refreshing ? { animation: 'spin 0.9s linear infinite' } : undefined}
                />
                {refreshing ? 'Syncing...' : 'Refresh'}
              </button>
            )}
          </div>
        </div>

        {error && (
          <div style={{ padding: '16px 24px 0' }}>
            <div className="alert alert-error">
              <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>Market Feed Temporarily Unavailable:</strong> Please refresh in a moment or contact our brokerage desk for current levels.
              </div>
            </div>
          </div>
        )}

        <div className="table-scroll">
          <table className="markets-table">
            <thead>
              <tr>
                <th>
                  <button type="button" className="sort-btn" onClick={() => handleSort('symbol')}>
                    Instrument <ArrowUpDown size={12} />
                  </button>
                </th>
                <th className="align-right">
                  <button type="button" className="sort-btn" onClick={() => handleSort('price')}>
                    Price <ArrowUpDown size={12} />
                  </button>
                </th>
                <th className="align-right">Change</th>
                <th className="align-right">
                  <button type="button" className="sort-btn" onClick={() => handleSort('changePercent')}>
                    % Change <ArrowUpDown size={12} />
                  </button>
                </th>
                <th>
                  <button type="button" className="sort-btn" onClick={() => handleSort('status')}>
                    Status <ArrowUpDown size={12} />
                  </button>
                </th>
                <th>Source / Updated</th>
                <th className="align-right">Chart</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 7 }).map((_, idx) => (
                  <tr key={idx}>
                    <td><span className="skeleton" style={{ width: 150, height: 18 }} /></td>
                    <td className="align-right"><span className="skeleton" style={{ width: 78, height: 18 }} /></td>
                    <td className="align-right"><span className="skeleton" style={{ width: 58, height: 18 }} /></td>
                    <td className="align-right"><span className="skeleton" style={{ width: 64, height: 22 }} /></td>
                    <td><span className="skeleton" style={{ width: 82, height: 22 }} /></td>
                    <td><span className="skeleton" style={{ width: 132, height: 16 }} /></td>
                    <td className="align-right"><span className="skeleton" style={{ width: 28, height: 28 }} /></td>
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '48px 20px', color: 'var(--ink-muted)' }}>
                    No instruments match your current filter. Try clearing the search query or selecting All Statuses.
                  </td>
                </tr>
              ) : (
                filtered.map((inst) => {
                  const pct = inst.changePercent;
                  const trend = pct > 0 ? 'up' : pct < 0 ? 'down' : 'flat';
                  const TrendIcon = pct > 0 ? TrendingUp : pct < 0 ? TrendingDown : Minus;

                  return (
                    <tr
                      key={inst.symbol}
                      onClick={() => setSelected(inst)}
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelected(inst);
                        }
                      }}
                      aria-label={`View details for ${inst.displayName}`}
                    >
                      <td>
                        <div className="inst-cell">
                          <span className="inst-symbol">
                            {inst.symbol}
                            <span className="inst-cat-chip">{categoryLabel(inst.category)}</span>
                          </span>
                          <span className="inst-name">{inst.displayName}</span>
                        </div>
                      </td>

                      <td className="align-right mono" style={{ fontWeight: 700, color: 'var(--ink-primary)' }}>
                        {inst.price !== null ? formatPrice(inst.price, inst.digits) : '—'}
                      </td>

                      <td
                        className={`align-right mono ${
                          inst.change > 0 ? 'trend-up' : inst.change < 0 ? 'trend-down' : 'trend-flat'
                        }`}
                        style={{ fontSize: '0.86rem' }}
                      >
                        {inst.change !== null ? formatSigned(inst.change, inst.digits) : '—'}
                      </td>

                      <td className="align-right">
                        {pct !== null ? (
                          <span className={`trend-pill ${trend}`}>
                            <TrendIcon size={12} aria-hidden="true" />
                            {formatPercent(pct)}
                          </span>
                        ) : (
                          <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                            —
                          </span>
                        )}
                      </td>

                      <td>
                        <StatusBadge status={inst.status} title={inst.statusReason} />
                      </td>

                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--ink-charcoal)' }}>
                            {inst.source || 'Contact Desk'}
                          </span>
                          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                            {formatTimestamp(inst.timestamp)}
                          </span>
                        </div>
                      </td>

                      <td className="align-right">
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          style={{ padding: '7px 10px' }}
                          aria-label={`Open chart for ${inst.symbol}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelected(inst);
                          }}
                        >
                          <BarChart2 size={15} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="markets-footer-bar">
          <div>
            Showing <strong>{filtered.length}</strong> of <strong>{instruments.length}</strong> instruments •
            Quotes labeled clearly as Live, Delayed, Reference, Market Closed, or Unavailable.
          </div>
          <div className="mono" style={{ fontSize: '0.74rem' }}>
            Last sync: {updatedAt ? formatTimestamp(updatedAt) : 'Pending'}
          </div>
        </div>
      </div>

      <InstrumentModal instrument={selected} onClose={() => setSelected(null)} />
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </>
  );
}
