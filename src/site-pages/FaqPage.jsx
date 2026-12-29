'use client';

import { useMemo, useState } from 'react';
import { Link } from '@/src/lib/router-compat';
import { Search, ChevronDown } from 'lucide-react';
import { useSeo } from '../hooks/useSeo.js';
import { FAQS } from '../data/siteContent.js';

export function FaqPage() {
  useSeo({
    title: 'Frequently Asked Questions',
    description:
      'Answers about Profnix Global brokerage services, global markets, 350+ cryptocurrency capabilities, consultations, and privacy.'
  });

  const [search, setSearch] = useState('');
  const [cat, setCat] = useState('All');
  const [openIdx, setOpenIdx] = useState(0);

  const cats = ['All', ...Array.from(new Set(FAQS.map((f) => f.category)))];

  const items = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FAQS.filter((f) => {
      if (cat !== 'All' && f.category !== cat) return false;
      if (q && !f.q.toLowerCase().includes(q) && !f.a.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [search, cat]);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="eyebrow eyebrow-light">Help &amp; Documentation</div>
          <h1>Frequently Asked Questions</h1>
          <p>
            Clear answers covering our brokerage services, market pricing statuses, consultations,
            and client confidentiality.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 880 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 20, alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="category-tabs">
              {cats.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`tab-btn ${cat === c ? 'active' : ''}`}
                  onClick={() => setCat(c)}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="search-box" style={{ flex: '1 1 220px' }}>
              <Search size={16} aria-hidden="true" />
              <input
                type="search"
                className="search-input"
                placeholder="Search questions..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search FAQs"
              />
            </div>
          </div>

          <div className="faq-list">
            {items.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', color: 'var(--ink-muted)' }}>
                No matching questions found.
              </div>
            ) : (
              items.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={item.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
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
              })
            )}
          </div>

          <div className="card" style={{ marginTop: 34, textAlign: 'center', background: 'var(--bg-surface)' }}>
            <h2 style={{ fontSize: '1.3rem' }}>Need Specific Guidance?</h2>
            <p style={{ marginTop: 8, color: 'var(--ink-secondary)' }}>
              Our consultation desk responds within one business day.
            </p>
            <Link to="/contact" className="btn btn-primary" style={{ marginTop: 18 }}>
              Contact / Book a Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
