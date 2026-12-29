'use client';

import { Link } from '@/src/lib/router-compat';
import { Mail, Phone, MapPin } from 'lucide-react';
import { BrandMark } from '../ui/BrandMark.jsx';
import { BRAND_CONTACT } from '../../data/siteContent.js';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-link" aria-label="Profnix Global">
              <BrandMark size={36} />
              <span className="brand-wordmark">
                <span className="brand-name" style={{ color: '#ffffff' }}>Profnix</span>
                <span className="brand-sub" style={{ color: '#2af5b8' }}>Global</span>
              </span>
            </Link>
            <p style={{ marginTop: 16, maxWidth: 320, fontSize: '0.9rem', lineHeight: 1.65 }}>
              Professional brokerage and consultation services spanning global financial markets,
              foreign exchange, commodities, and 24/7 digital assets.
            </p>
            <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.86rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Mail size={14} color="#2af5b8" aria-hidden="true" />
                <a href={`mailto:${BRAND_CONTACT.email}`}>{BRAND_CONTACT.email}</a>
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Phone size={14} color="#2af5b8" aria-hidden="true" />
                <a href={`tel:${BRAND_CONTACT.phone.replace(/\s+/g, '')}`}>{BRAND_CONTACT.phone}</a>
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'flex-start', gap: 8 }}>
                <MapPin size={14} color="#2af5b8" style={{ marginTop: 4, flexShrink: 0 }} aria-hidden="true" />
                <span>{BRAND_CONTACT.addressLine1}, {BRAND_CONTACT.addressLine2}</span>
              </span>
            </div>
          </div>

          <div>
            <div className="footer-heading">Markets</div>
            <ul className="footer-links">
              <li><Link to="/markets?category=forex">Forex Rates</Link></li>
              <li><Link to="/markets?category=metals">Precious Metals</Link></li>
              <li><Link to="/markets?category=energy">Energy Commodities</Link></li>
              <li><Link to="/markets?category=indices">Global Indices</Link></li>
              <li><Link to="/markets?category=shares">International Shares</Link></li>
              <li><Link to="/markets?category=crypto">Digital Assets</Link></li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Company</div>
            <ul className="footer-links">
              <li><Link to="/services">Services &amp; Account Tiers</Link></li>
              <li><Link to="/about">About Profnix Global</Link></li>
              <li><Link to="/insights">Market Insights</Link></li>
              <li><Link to="/faq">Frequently Asked Questions</Link></li>
              <li><Link to="/contact">Book a Consultation</Link></li>
              <li><Link to="/become-consultant">Become a Consultant</Link></li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Pricing Clarity</div>
            <p style={{ fontSize: '0.84rem', lineHeight: 1.65 }}>
              Every market quote displays its current status (<strong style={{ color: '#e2e8f0' }}>Live</strong>,{' '}
              <strong style={{ color: '#e2e8f0' }}>Delayed</strong>,{' '}
              <strong style={{ color: '#e2e8f0' }}>Reference</strong>,{' '}
              <strong style={{ color: '#e2e8f0' }}>Market Closed</strong>, or{' '}
              <strong style={{ color: '#e2e8f0' }}>Unavailable</strong>) alongside its latest update
              time. For executable brokerage levels, contact our desk directly.
            </p>
          </div>
        </div>

        <div className="footer-disclosure">
          <strong style={{ color: '#cbd5e1' }}>Risk Disclosure:</strong> Financial markets,
          leveraged products, and digital assets involve substantial risk of loss and may not be suitable
          for all participants. Displayed market quotes are provided for informational purposes only and
          do not constitute financial or investment advice. Formal brokerage terms, fee schedules, and
          regulatory disclosures are provided prior to onboarding.
        </div>

        <div className="footer-bottom">
          <span>© {year} Profnix Global. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
