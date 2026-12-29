'use client';

import { Link } from '@/src/lib/router-compat';
import { ArrowRight, Check, Info } from 'lucide-react';
import { useSeo } from '../hooks/useSeo.js';
import { SectionHeader } from '../components/ui/SectionHeader.jsx';
import { SERVICES, FEATURED_SERVICES, ACCOUNT_TIERS } from '../data/siteContent.js';
import { CryptoShowcaseSection } from '../components/markets/CryptoShowcaseSection.jsx';

export function ServicesPage() {
  useSeo({
    title: 'Services & Digital Assets',
    description:
      'Explore Profnix Global brokerage services across Forex, metals, energy, equities, and 350+ cryptocurrencies including Profnix Wallet, App, Spot Trading, and Instant Buy.'
  });

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="eyebrow eyebrow-light">Brokerage &amp; Digital Assets</div>
          <h1>Global Markets &amp; Cryptocurrency Services</h1>
          <p>
            Personal brokerage guidance across global currencies, commodities, equities, and 350+
            cryptocurrencies with 24/7 spot access.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Service Areas"
            title="Multi-Asset & Cryptocurrency Capabilities"
            subtitle="Explore traditional global financial markets alongside our full 24/7 digital-asset suite."
          />

          <div className="grid-2" style={{ marginBottom: 32 }}>
            {FEATURED_SERVICES.map((svc) => (
              <article key={svc.id} className="photo-card">
                <div className="photo-card-media">
                  <img src={svc.image} alt={svc.imageAlt} />
                  <span className="photo-card-index">{svc.index}</span>
                </div>
                <div className="photo-card-body">
                  <h2 style={{ fontSize: '1.45rem' }}>{svc.title}</h2>
                  <p style={{ marginTop: 10, color: 'var(--ink-secondary)', flex: 1 }}>{svc.description}</p>
                  <Link to={svc.to} className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start', marginTop: 18 }}>
                    {svc.ctaLabel}
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="grid-2">
            {SERVICES.map((svc) => (
              <article key={svc.id} className="card">
                <span className="inst-cat-chip">{svc.category}</span>
                <h2 style={{ fontSize: '1.4rem', marginTop: 10 }}>{svc.title}</h2>
                <p style={{ marginTop: 10, color: 'var(--ink-secondary)' }}>{svc.description}</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '18px 0 22px', display: 'flex', flexDirection: 'column', gap: 9 }}>
                  {svc.highlights.map((h) => (
                    <li key={h} style={{ display: 'flex', alignItems: 'flex-start', gap: 9, fontSize: '0.9rem', color: 'var(--ink-charcoal)' }}>
                      <Check size={16} color="#059669" style={{ marginTop: 3, flexShrink: 0 }} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <Link to={svc.to} className="btn btn-outline btn-sm">
                  {svc.ctaLabel}
                  <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CryptoShowcaseSection />

      <section className="section section-surface">
        <div className="container">
          <SectionHeader
            eyebrow="Account Tiers"
            title="Structured Around Client Objectives"
            subtitle="Exact commercial terms (spreads, commissions, minimums, and margin policies) are marked for final owner confirmation prior to commercial launch."
            centered
          />

          <div className="grid-3">
            {ACCOUNT_TIERS.map((tier) => (
              <div
                key={tier.name}
                className="card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  borderColor: tier.featured ? 'var(--accent-blue)' : 'var(--border-subtle)',
                  boxShadow: tier.featured ? 'var(--shadow-md)' : 'var(--shadow-sm)',
                  position: 'relative'
                }}
              >
                <span
                  className={`status-badge ${tier.featured ? 'status-reference' : 'status-market-closed'}`}
                  style={{ alignSelf: 'flex-start', marginBottom: 14 }}
                >
                  {tier.badge}
                </span>
                <h3 style={{ fontSize: '1.5rem' }}>{tier.name}</h3>
                <p style={{ marginTop: 8, fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
                  {tier.summary}
                </p>

                <div style={{ marginTop: 22, borderTop: '1px solid var(--border-subtle)', paddingTop: 18, display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                  {tier.details.map((row) => (
                    <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: '0.88rem' }}>
                      <span style={{ color: 'var(--ink-muted)' }}>{row.label}</span>
                      <span style={{ fontWeight: 700, color: 'var(--ink-primary)', textAlign: 'right' }}>{row.value}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to="/contact?topic=Account+Consultation"
                  className={`btn ${tier.featured ? 'btn-primary' : 'btn-navy'}`}
                  style={{ marginTop: 26, width: '100%' }}
                >
                  Request Tier Details
                  <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>

          <div className="alert alert-info" style={{ marginTop: 26 }}>
            <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span style={{ fontSize: '0.86rem' }}>
              <strong>*Consultation Note:</strong> Applicable brokerage fees, account terms, and
              jurisdictional eligibility are confirmed personally prior to formal onboarding.
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
