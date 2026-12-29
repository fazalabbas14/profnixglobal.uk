'use client';

import { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { useSeo } from '../hooks/useSeo.js';
import { INSIGHTS } from '../data/siteContent.js';

export function InsightsPage() {
  useSeo({
    title: 'Insights & Market Research',
    description:
      'Original briefings on multi-asset market structure, data status transparency, session liquidity, and macro commodity monitoring.'
  });

  const [category, setCategory] = useState('All');
  const [activePost, setActivePost] = useState(null);

  const categories = ['All', ...Array.from(new Set(INSIGHTS.map((i) => i.category)))];
  const filtered = category === 'All' ? INSIGHTS : INSIGHTS.filter((i) => i.category === category);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="eyebrow eyebrow-light">Research &amp; Briefings</div>
          <h1>Insights &amp; Market Commentary</h1>
          <p>
            Educational analysis covering market data infrastructure, cross-asset session
            dynamics, and multi-asset risk awareness.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="category-tabs" style={{ marginBottom: 28 }}>
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                className={`tab-btn ${category === c ? 'active' : ''}`}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid-2">
            {filtered.map((post) => (
                  <article key={post.id} id={post.id} className="photo-card">
                    <div className="photo-card-media">
                      <img src={post.image} alt={post.imageAlt} loading="lazy" />
                    </div>
                    <div className="photo-card-body">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                        <span className="inst-cat-chip">{post.category}</span>
                        <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>{post.readTime}</span>
                      </div>
                      <h2 style={{ fontSize: '1.24rem', lineHeight: 1.28 }}>{post.title}</h2>
                      <p style={{ marginTop: 10, fontSize: '0.92rem', color: 'var(--ink-secondary)', flex: 1 }}>
                        {post.excerpt}
                      </p>
                      <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>{post.date}</span>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => setActivePost(post)}
                        >
                          Read Article <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  </article>
            ))}
          </div>
        </div>
      </section>

      {activePost && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActivePost(null);
          }}
        >
          <div className="modal-panel" style={{ maxWidth: 720 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, marginBottom: 18 }}>
              <div>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8 }}>
                  <span className="inst-cat-chip">{activePost.category}</span>
                  <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                    {activePost.date} • {activePost.readTime}
                  </span>
                </div>
                <h2 style={{ fontSize: '1.65rem' }}>{activePost.title}</h2>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                style={{ padding: 8 }}
                onClick={() => setActivePost(null)}
                aria-label="Close article"
              >
                <X size={18} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, color: 'var(--ink-charcoal)', lineHeight: 1.75 }}>
              {activePost.body.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
