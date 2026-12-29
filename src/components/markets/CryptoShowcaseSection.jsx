'use client';

import { Link } from '@/src/lib/router-compat';
import { Wallet, Smartphone, TrendingUp, Zap, ArrowRight } from 'lucide-react';
import { CRYPTO_FEATURES } from '../../data/siteContent.js';
import { Reveal } from '../ui/Reveal.jsx';

const ICON_MAP = {
  wallet: Wallet,
  smartphone: Smartphone,
  trending: TrendingUp,
  zap: Zap
};

export function CryptoShowcaseSection() {
  return (
    <section className="section section-navy crypto-showcase" aria-labelledby="crypto-showcase-heading">
      <div className="container">
        <Reveal>
          <div className="crypto-showcase-top">
            <div className="crypto-showcase-copy">
              <div className="eyebrow eyebrow-light">Digital Asset Ecosystem</div>
              <h2 id="crypto-showcase-heading" className="crypto-showcase-title">
                Buy Bitcoin, Ethereum, and{' '}
                <span className="crypto-highlight">350+</span> Cryptocurrencies
              </h2>
              <p className="crypto-showcase-lead">
                Seamlessly navigate 24/7 digital-asset markets with live spot pricing, secure
                wallet infrastructure, and dedicated brokerage guidance tailored to your portfolio.
              </p>
            </div>

            <div className="crypto-showcase-cta">
              <Link to="/markets?category=crypto" className="btn btn-primary btn-lg">
                Start Trading
                <ArrowRight size={18} />
              </Link>
              <Link to="/contact?topic=Cryptocurrency+%26+Digital+Assets" className="btn btn-outline-light btn-lg">
                Speak With Crypto Desk
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div className="crypto-subhead">
            <h3>Find Your Next Crypto Opportunity</h3>
            <span className="mono">24/7 Spot Liquidity · Instant Onboarding</span>
          </div>
        </Reveal>

        <div className="grid-4">
          {CRYPTO_FEATURES.map((feat, idx) => {
            const Icon = ICON_MAP[feat.icon] || Zap;
            return (
              <Reveal key={feat.id} delay={80 + idx * 55}>
                <article className={`crypto-feature-card ${idx === 2 ? 'featured' : ''}`}>
                  <div className="crypto-feature-top">
                    <div className="crypto-icon-tile">
                      <Icon size={20} />
                    </div>
                    <span className="crypto-badge">{feat.badge}</span>
                  </div>
                  <h4>{feat.title}</h4>
                  <p>{feat.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
