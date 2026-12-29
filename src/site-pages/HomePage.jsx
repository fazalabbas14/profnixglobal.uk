'use client';

import { useState } from 'react';
import { Link } from '@/src/lib/router-compat';
import {
  ArrowRight,
  ShieldCheck,
  Users,
  Lock,
  Compass,
  ChevronDown,
  Mail,
  Phone,
  MapPin,
  Pause,
  Play,
  Clock,
  Globe2,
  Cpu,
  Activity
} from 'lucide-react';
import { useSeo } from '../hooks/useSeo.js';
import { Reveal } from '../components/ui/Reveal.jsx';
import { SectionHeader } from '../components/ui/SectionHeader.jsx';
import { FuturisticHeroVisual } from '../components/markets/FuturisticHeroVisual.jsx';
import { CryptoShowcaseSection } from '../components/markets/CryptoShowcaseSection.jsx';
import { TickerStrip } from '../components/layout/TickerStrip.jsx';
import { MarketsDashboard } from '../components/markets/MarketsDashboard.jsx';
import { ConsultationForm } from '../components/forms/ConsultationForm.jsx';
import { useMarketData } from '../hooks/MarketContext.jsx';
import {
  FEATURED_SERVICES,
  ADVANTAGES,
  TESTIMONIALS,
  INSIGHTS,
  FAQS,
  BRAND_CONTACT
} from '../data/siteContent.js';

const ADVANTAGE_ICONS = [Compass, ShieldCheck, Lock, Users];

export function HomePage() {
  const markets = useMarketData();
  useSeo({
    title: 'Global Markets & Personal Brokerage Guidance',
    description:
      'Explore global financial markets, 350+ cryptocurrencies, and connect with dedicated professionals for personal brokerage and digital-asset guidance.'
  });

  const [openFaq, setOpenFaq] = useState(0);
  const [lightingPaused, setLightingPaused] = useState(false);

  return (
    <>
      {/* HERO BANNER — Futuristic Dark Teal/Emerald, Cyan-to-Purple Gradient Type & 3D Core */}
      <section className={`hero ${lightingPaused ? 'lighting-paused' : ''}`}>
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="hero-guide-lines" aria-hidden="true" />

        <div className="container">
          <div className="hero-center-stack">
            <div className="hero-kicker-pill">
              <span className="hero-kicker-dot" aria-hidden="true" />
              Profnix Global · Multi-Asset &amp; Crypto Brokerage
            </div>

            <h1 className="hero-title">
              Global <span className="text-gradient-spectrum">Financial Intelligence</span>
              <br />
              Built for the Future of Markets
            </h1>

            <p className="hero-lead">
              Real-time market insights, smarter strategies, and powerful financial solutions for a
              connected global economy.
            </p>

            <div className="hero-cta-row">
              <Link to="/markets" className="btn btn-primary btn-lg">
                Explore Markets
                <ArrowRight size={18} />
              </Link>
              <Link to="/contact?topic=Account+Consultation" className="btn btn-outline-light btn-lg">
                Book a Consultation
              </Link>
            </div>

            <FuturisticHeroVisual paused={lightingPaused} />
          </div>
        </div>

        {/* Architectural 4-Column Capability Bar */}
        <div className="hero-capability-bar">
          <div className="container">
            <div className="hero-capability-grid">
              <div className="hero-cap-item">
                <div className="hero-cap-icon"><Globe2 size={17} /></div>
                <div>
                  <div className="hero-cap-title">Multi-Asset Markets</div>
                  <div className="hero-cap-sub">FX, Metals, Energy &amp; Equities</div>
                </div>
              </div>
              <div className="hero-cap-item">
                <div className="hero-cap-icon"><Cpu size={17} /></div>
                <div>
                  <div className="hero-cap-title">350+ Cryptocurrencies</div>
                  <div className="hero-cap-sub">24/7 Spot, Wallet &amp; Instant Buy</div>
                </div>
              </div>
              <div className="hero-cap-item highlighted">
                <div className="hero-cap-icon"><ShieldCheck size={17} /></div>
                <div>
                  <div className="hero-cap-title">Verified Pricing Clarity</div>
                  <div className="hero-cap-sub">Live, Reference &amp; Session Status</div>
                </div>
              </div>
              <div className="hero-cap-item">
                <div className="hero-cap-icon"><Activity size={17} /></div>
                <div>
                  <div className="hero-cap-title">Personal Brokerage</div>
                  <div className="hero-cap-sub">Dedicated 1-to-1 Advisory Desk</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-bottom-rail">
          <div className="container">
            <div className="hero-rail-inner">
              <span>Financial Markets · Cryptocurrency &amp; Spot Desk · Personal Brokerage</span>
              <button
                type="button"
                className="hero-pause-btn"
                onClick={() => setLightingPaused((v) => !v)}
                aria-pressed={lightingPaused}
              >
                {lightingPaused ? <Play size={13} /> : <Pause size={13} />}
                {lightingPaused ? 'Resume Lighting' : 'Pause Lighting'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE MARKETS TICKER — Placed BELOW the hero banner as requested */}
      <TickerStrip instruments={markets.instruments} connection={markets.connection} />

      {/* FEATURED EDITORIAL SERVICES (Financial Markets + Cryptocurrency & Digital Assets with real photos) */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="split-section-head">
              <div>
                <div className="eyebrow">Brokerage &amp; Digital Assets</div>
                <h2 className="section-title">Traditional &amp; Digital Markets.</h2>
              </div>
              <p>Discover our multi-asset financial brokerage and 24/7 cryptocurrency capabilities.</p>
            </div>
          </Reveal>

          <div className="grid-2">
            {FEATURED_SERVICES.map((svc, idx) => (
              <Reveal key={svc.id} delay={idx * 70}>
                <article className="photo-card">
                  <div className="photo-card-media">
                    <img src={svc.image} alt={svc.imageAlt} loading="eager" />
                    <span className="photo-card-index">{svc.index}</span>
                  </div>
                  <div className="photo-card-body">
                    <h3 style={{ fontSize: '1.45rem' }}>{svc.title}</h3>
                    <p
                      style={{
                        marginTop: 10,
                        fontSize: '0.96rem',
                        color: 'var(--ink-secondary)',
                        lineHeight: 1.68,
                        flex: 1
                      }}
                    >
                      {svc.description}
                    </p>
                    <Link
                      to={svc.to}
                      style={{
                        marginTop: 22,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        fontWeight: 700,
                        fontSize: '0.92rem',
                        color: 'var(--accent-blue)'
                      }}
                    >
                      {svc.ctaLabel}
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* DEDICATED CRYPTOCURRENCY SHOWCASE (350+ Cryptos, Wallet, App, Spot Trading, Instant Buy) */}
      <CryptoShowcaseSection />

      {/* LIVE MARKETS DESK */}
      <section className="section section-surface" id="live-markets">
        <div className="container">
          <Reveal>
            <div className="split-section-head">
              <div className="section-header" style={{ marginBottom: 0 }}>
                <div className="eyebrow">Markets Overview</div>
                <h2 className="section-title">Live &amp; Reference Market Monitor</h2>
                <p className="section-subtitle">
                  Filter by asset class, sort by price or daily movement, view historical charts,
                  and see the latest update time and status for every instrument.
                </p>
              </div>
              <Link to="/markets" className="btn btn-navy">
                Open Full Markets Desk
                <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <MarketsDashboard
              instruments={markets.instruments}
              categories={markets.categories}
              loading={markets.loading}
              refreshing={markets.refreshing}
              error={markets.error}
              connection={markets.connection}
              updatedAt={markets.updatedAt}
              onRefresh={markets.refresh}
              compact
            />
          </Reveal>
        </div>
      </section>

      {/* COMPANY INTRODUCTION */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 'clamp(32px, 5vw, 64px)' }}>
            <Reveal>
              <div className="eyebrow">About Profnix Global</div>
              <h2 className="section-title">
                Dedicated Brokerage Support Across Traditional &amp; Crypto Markets
              </h2>
              <p style={{ marginTop: 18, color: 'var(--ink-secondary)', fontSize: '1.03rem', lineHeight: 1.72 }}>
                Profnix Global serves private and corporate clients seeking clear, personal
                guidance across global financial markets and 24/7 digital assets. From foreign
                exchange and bullion monitoring to Bitcoin, Ethereum, and spot cryptocurrency
                onboarding, every engagement is built around clarity and discretion.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 26 }}>
                <Link to="/about" className="btn btn-navy">
                  About Our Firm
                  <ArrowRight size={16} />
                </Link>
                <Link to="/services" className="btn btn-outline">
                  Explore Services
                </Link>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: 16
                }}
              >
                {[
                  { label: 'Global Markets', value: '6 Asset Classes', note: 'Forex, metals, energy, indices, shares & crypto' },
                  { label: 'Digital Assets', value: '350+ Cryptos', note: 'Wallet, App, 24/7 Spot Trading & Instant Buy' },
                  { label: 'Market Status', value: 'Clear Labels', note: 'Live, Delayed, Reference & Closed transparency' },
                  { label: 'Client Focus', value: '1-to-1 Guidance', note: 'Confidential consultation tailored to your goals' }
                ].map((metric, idx) => (
                  <div
                    key={metric.label}
                    className="card"
                    style={{
                      padding: 22,
                      background: idx === 0 ? 'var(--bg-navy-900)' : '#ffffff',
                      color: idx === 0 ? '#ffffff' : 'inherit',
                      borderColor: idx === 0 ? 'var(--bg-navy-900)' : 'var(--border-subtle)'
                    }}
                  >
                    <div
                      className="mono"
                      style={{
                        fontSize: '0.68rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.09em',
                        color: idx === 0 ? 'var(--accent-gold-light)' : 'var(--accent-blue)'
                      }}
                    >
                      {metric.label}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.32rem',
                        fontWeight: 700,
                        marginTop: 8,
                        color: idx === 0 ? '#ffffff' : 'var(--ink-primary)'
                      }}
                    >
                      {metric.value}
                    </div>
                    <p
                      style={{
                        marginTop: 6,
                        fontSize: '0.82rem',
                        color: idx === 0 ? '#a6cbc5' : 'var(--ink-muted)'
                      }}
                    >
                      {metric.note}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* MARKET INSIGHTS (WITH REAL EDITORIAL PHOTOGRAPHY) */}
      <section className="section section-surface">
        <div className="container">
          <Reveal>
            <div className="split-section-head">
              <div>
                <div className="eyebrow">Educational Resources</div>
                <h2 className="section-title">Market Insights</h2>
              </div>
              <p>
                Concise educational primers covering precious metals drivers and global currency
                mechanics.
              </p>
            </div>
          </Reveal>

          <div className="grid-2">
            {INSIGHTS.map((post, idx) => (
              <Reveal key={post.id} delay={idx * 60}>
                <article className="photo-card">
                  <div className="photo-card-media">
                    <img src={post.image} alt={post.imageAlt} loading="lazy" />
                  </div>
                  <div className="photo-card-body">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                      <span
                        className="mono"
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                          color: 'var(--accent-blue)'
                        }}
                      >
                        {post.category}
                      </span>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          fontSize: '0.76rem',
                          color: 'var(--ink-muted)'
                        }}
                      >
                        <Clock size={13} aria-hidden="true" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 style={{ fontSize: '1.2rem', lineHeight: 1.3 }}>{post.title}</h3>
                    <p style={{ marginTop: 10, fontSize: '0.9rem', color: 'var(--ink-secondary)', flex: 1 }}>
                      {post.excerpt}
                    </p>
                    <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{post.date}</span>
                      <Link
                        to={`/insights#${post.id}`}
                        style={{
                          color: 'var(--accent-blue)',
                          fontWeight: 700,
                          fontSize: '0.86rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4
                        }}
                      >
                        Read Brief <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 34 }}>
            <Link to="/insights" className="btn btn-outline">
              Browse All Insights
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ADVANTAGES (NAVY BAND) */}
      <section className="section section-navy">
        <div className="container">
          <Reveal>
            <SectionHeader
              eyebrow="Why Profnix Global"
              title="Trusted Guidance, Transparent Markets, Personal Care"
              subtitle="Every client relationship is grounded in clear communication, confidential handling, and disciplined brokerage execution."
              light
            />
          </Reveal>

          <div className="grid-4">
            {ADVANTAGES.map((adv, idx) => {
              const Icon = ADVANTAGE_ICONS[idx] || ShieldCheck;
              return (
                <Reveal key={adv.title} delay={idx * 55}>
                  <div className="card-navy" style={{ height: '100%' }}>
                    <div className="icon-box icon-box-navy">
                      <Icon size={21} />
                    </div>
                    <h3 style={{ fontSize: '1.12rem', marginBottom: 10 }}>{adv.title}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--ink-on-navy-muted)', lineHeight: 1.65 }}>
                      {adv.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CLIENT PERSPECTIVES */}
      <section className="section">
        <div className="container">
          <Reveal>
            <SectionHeader
              eyebrow="Client Perspectives"
              title="Built Around Lasting Client Trust"
              subtitle="Feedback slots showcasing the experience clients receive across brokerage, markets, and consultation mandates."
              centered
            />
          </Reveal>

          <div className="grid-3">
            {TESTIMONIALS.map((t, idx) => (
              <Reveal key={t.id} delay={idx * 50}>
                <figure className="card" style={{ margin: 0, height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <blockquote style={{ margin: 0, fontSize: '0.96rem', color: 'var(--ink-charcoal)', flex: 1, lineHeight: 1.7 }}>
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption style={{ marginTop: 20, paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--ink-primary)' }}>{t.author}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{t.role}</div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ PREVIEW */}
      <section className="section section-surface">
        <div className="container">
          <div className="grid-2" style={{ gap: 'clamp(32px, 5vw, 60px)', alignItems: 'start' }}>
            <Reveal>
              <div className="eyebrow">FAQ</div>
              <h2 className="section-title">Clear Answers About Our Brokerage &amp; Crypto Desk</h2>
              <p style={{ marginTop: 14, color: 'var(--ink-secondary)', fontSize: '1rem' }}>
                Learn how consultations work, what asset classes we cover, and how to read market
                status labels across the platform.
              </p>
              <Link to="/faq" className="btn btn-outline" style={{ marginTop: 22 }}>
                Browse Full FAQ
                <ArrowRight size={16} />
              </Link>
            </Reveal>

            <Reveal delay={70}>
              <div className="faq-list">
                {FAQS.slice(0, 4).map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                      <button
                        type="button"
                        className="faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          size={18}
                          style={{
                            flexShrink: 0,
                            transform: isOpen ? 'rotate(180deg)' : 'none',
                            transition: 'transform 200ms ease'
                          }}
                        />
                      </button>
                      {isOpen && <div className="faq-answer">{item.a}</div>}
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CONTACT / CONSULTATION */}
      <section className="section" id="contact">
        <div className="container">
          <div className="grid-2" style={{ gap: 'clamp(32px, 5vw, 60px)', alignItems: 'start' }}>
            <Reveal>
              <div className="eyebrow">Contact &amp; Consultation</div>
              <h2 className="section-title">Speak With the Profnix Global Desk</h2>
              <p style={{ marginTop: 14, color: 'var(--ink-secondary)', fontSize: '1.02rem' }}>
                Connect with a specialist regarding global financial markets, 24/7 cryptocurrency
                spot services, or tailored brokerage account options.
              </p>

              <div className="card" style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div style={{ display: 'flex', gap: 14 }}>
                  <div className="icon-box" style={{ marginBottom: 0, flexShrink: 0 }}><Mail size={19} /></div>
                  <div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', fontWeight: 600 }}>Email Support</div>
                    <a href={`mailto:${BRAND_CONTACT.email}`} style={{ fontWeight: 700, color: 'var(--ink-primary)' }}>
                      {BRAND_CONTACT.email}
                    </a>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 14 }}>
                  <div className="icon-box icon-box-gold" style={{ marginBottom: 0, flexShrink: 0 }}><Phone size={19} /></div>
                  <div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', fontWeight: 600 }}>Direct Telephone</div>
                    <a href={`tel:${BRAND_CONTACT.phone.replace(/\s+/g, '')}`} style={{ fontWeight: 700, color: 'var(--ink-primary)' }}>
                      {BRAND_CONTACT.phone}
                    </a>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 14 }}>
                  <div className="icon-box" style={{ marginBottom: 0, flexShrink: 0 }}><MapPin size={19} /></div>
                  <div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', fontWeight: 600 }}>Office Address</div>
                    <div style={{ fontWeight: 700, color: 'var(--ink-primary)' }}>{BRAND_CONTACT.addressLine1}</div>
                    <div style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>{BRAND_CONTACT.addressLine2}</div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={70}>
              <ConsultationForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
