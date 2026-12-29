'use client';

import { Link, useSearchParams } from '@/src/lib/router-compat';
import { ShieldAlert, MessageSquare, ArrowRight } from 'lucide-react';
import { useSeo } from '../hooks/useSeo.js';
import { TickerStrip } from '../components/layout/TickerStrip.jsx';
import { MarketsDashboard } from '../components/markets/MarketsDashboard.jsx';
import { useMarketData } from '../hooks/MarketContext.jsx';

export function MarketsPage() {
  const markets = useMarketData();
  const [params] = useSearchParams();
  const initialCategory = params.get('category') || 'all';

  useSeo({
    title: 'Markets — Forex, Metals, Energy, Indices, Shares & Digital Assets',
    description:
      'Monitor global prices across currencies, precious metals, energy, equity indices, international shares, and digital assets with transparent status labels and historical charts.'
  });

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="eyebrow eyebrow-light">Global Markets</div>
          <h1>Live &amp; Reference Market Monitor</h1>
          <p>
            Search, filter, and sort Forex, precious metals, energy commodities, equity indices,
            international shares, and digital assets. Every instrument displays its current status
            and latest update timestamp.
          </p>
        </div>
      </section>

      <TickerStrip instruments={markets.instruments} connection={markets.connection} />

      <section className="section-tight">
        <div className="container">
          <MarketsDashboard
            instruments={markets.instruments}
            categories={markets.categories}
            loading={markets.loading}
            refreshing={markets.refreshing}
            error={markets.error}
            connection={markets.connection}
            updatedAt={markets.updatedAt}
            onRefresh={markets.refresh}
            initialCategory={initialCategory}
          />

          <div className="grid-2" style={{ marginTop: 28 }}>
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <ShieldAlert size={18} color="#0d9488" />
                <h2 style={{ fontSize: '1.12rem' }}>Market Status Guide</h2>
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                <li><strong>Live:</strong> Real-time market quote during active trading hours.</li>
                <li><strong>Delayed:</strong> Deferred quote or recently cached price awaiting the next update.</li>
                <li><strong>Reference:</strong> Official daily benchmark rate (such as ECB daily FX fixings).</li>
                <li><strong>Market Closed:</strong> Exchange or session is currently closed; showing last closing price.</li>
                <li><strong>Unavailable:</strong> Quote temporarily unavailable — contact our desk for current levels.</li>
              </ul>
            </div>

            <div
              className="card"
              style={{
                background: 'var(--bg-navy-900)',
                borderColor: 'var(--bg-navy-800)',
                color: '#f8fafc',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <MessageSquare size={18} color="#2af5b8" />
                  <h2 style={{ fontSize: '1.15rem', color: '#ffffff' }}>Need Personal Market Guidance?</h2>
                </div>
                <p style={{ fontSize: '0.92rem', color: '#a8cbc5', lineHeight: 1.65 }}>
                  Speak directly with a Profnix Global brokerage specialist for executable quotes,
                  account options, or multi-asset consultation tailored to your goals.
                </p>
              </div>
              <div style={{ marginTop: 22 }}>
                <Link to="/contact?topic=Global+Markets+Brokerage" className="btn btn-gold btn-sm">
                  Book a Consultation
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
