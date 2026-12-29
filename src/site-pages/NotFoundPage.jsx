'use client';

import { Link } from '@/src/lib/router-compat';
import { ArrowLeft } from 'lucide-react';
import { useSeo } from '../hooks/useSeo.js';

export function NotFoundPage() {
  useSeo({ title: 'Page Not Found' });
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 560, textAlign: 'center' }}>
        <div className="mono" style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-gold-dark)' }}>
          ERROR 404
        </div>
        <h1 style={{ fontSize: '2.5rem', marginTop: 10 }}>Page Not Found</h1>
        <p style={{ marginTop: 12, color: 'var(--ink-secondary)' }}>
          The page you requested does not exist or may have moved during the platform redesign.
        </p>
        <Link to="/" className="btn btn-navy" style={{ marginTop: 26 }}>
          <ArrowLeft size={16} /> Return to Home
        </Link>
      </div>
    </section>
  );
}
