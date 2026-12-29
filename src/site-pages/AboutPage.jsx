'use client';

import { Link } from '@/src/lib/router-compat';
import { ShieldCheck, Lock, Users, FileCheck2, ArrowRight } from 'lucide-react';
import { useSeo } from '../hooks/useSeo.js';
import { SectionHeader } from '../components/ui/SectionHeader.jsx';
import { BRAND_CONTACT } from '../data/siteContent.js';

export function AboutPage() {
  useSeo({
    title: 'About Us',
    description:
      'Learn how Profnix Global delivers personal brokerage guidance across global financial markets and 24/7 digital assets.'
  });

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="eyebrow eyebrow-light">About Profnix Global</div>
          <h1>Personal Brokerage. Global Perspective.</h1>
          <p>
            Connecting clients with global financial markets and 24/7 cryptocurrency opportunities
            under one confidential brokerage desk.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: 'clamp(32px, 5vw, 60px)' }}>
            <div>
              <SectionHeader
                eyebrow="Our Mission"
                title="Clear Guidance for Complex Decisions"
                subtitle="Whether monitoring foreign exchange and precious metals or navigating 24/7 digital-asset spot markets, clients deserve direct communication and honest pricing visibility."
              />
              <p style={{ color: 'var(--ink-secondary)', lineHeight: 1.72 }}>
                Profnix Global pairs a focused, modern market experience with personal human
                support. Every client inquiry is handled discreetly, giving individuals, families,
                and businesses a dependable partner across multi-asset and cross-border decisions.
              </p>
            </div>

            <div className="card" style={{ background: 'var(--bg-surface)' }}>
              <h2 style={{ fontSize: '1.25rem', marginBottom: 14 }}>Office &amp; Contact Information</h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.92rem' }}>
                <li><strong>Firm:</strong> {BRAND_CONTACT.companyName}</li>
                <li><strong>Address:</strong> {BRAND_CONTACT.addressLine1}, {BRAND_CONTACT.addressLine2}</li>
                <li><strong>Email:</strong> {BRAND_CONTACT.email}</li>
                <li><strong>Telephone:</strong> {BRAND_CONTACT.phone}</li>
                <li><strong>Hours:</strong> {BRAND_CONTACT.hours}</li>
              </ul>
              <div className="alert alert-info" style={{ marginTop: 18 }}>
                <FileCheck2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ fontSize: '0.82rem' }}>
                  Formal terms of engagement and jurisdictional eligibility are provided during
                  client onboarding.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <SectionHeader
            eyebrow="Our Standards"
            title="Guided by Three Core Commitments"
            centered
          />
          <div className="grid-3">
            {[
              {
                icon: ShieldCheck,
                title: 'Honest Market Pricing',
                text: 'Every displayed price clearly shows whether it is Live, Delayed, Reference, Market Closed, or Unavailable alongside its latest update time.'
              },
              {
                icon: Lock,
                title: 'Client Discretion',
                text: 'All consultation requests and brokerage mandates are handled confidentially with direct point-of-contact accountability.'
              },
              {
                icon: Users,
                title: 'Multi-Asset & Crypto Access',
                text: 'One coordinated brokerage desk bridging Forex, commodities, indices, shares, and 350+ cryptocurrencies.'
              }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card">
                  <div className="icon-box"><Icon size={22} /></div>
                  <h3 style={{ fontSize: '1.2rem' }}>{item.title}</h3>
                  <p style={{ marginTop: 10, fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>{item.text}</p>
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Book a Consultation
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
