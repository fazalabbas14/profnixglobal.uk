'use client';

import { useSearchParams } from '@/src/lib/router-compat';
import { Mail, Phone, MapPin, Clock, ShieldCheck } from 'lucide-react';
import { useSeo } from '../hooks/useSeo.js';
import { ConsultationForm } from '../components/forms/ConsultationForm.jsx';
import { BRAND_CONTACT } from '../data/siteContent.js';

export function ContactPage() {
  const [params] = useSearchParams();
  const defaultTopic = params.get('topic') || 'Account Consultation';

  useSeo({
    title: 'Contact & Book a Consultation',
    description:
      'Connect with Profnix Global for multi-asset brokerage services, global market consultations, and cryptocurrency & digital-asset onboarding.'
  });

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <div className="eyebrow eyebrow-light">Consultation Desk</div>
          <h1>Contact &amp; Book a Consultation</h1>
          <p>
            Submit your inquiry below to connect directly with our brokerage and consultation desk.
            You will receive a personal reference ID immediately upon submission.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: 'clamp(32px, 5vw, 60px)', alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="card">
                <h2 style={{ fontSize: '1.3rem', marginBottom: 18 }}>Direct Channels</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                  <div style={{ display: 'flex', gap: 14 }}>
                    <div className="icon-box" style={{ marginBottom: 0, flexShrink: 0 }}><Mail size={19} /></div>
                    <div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', fontWeight: 600 }}>Email</div>
                      <a href={`mailto:${BRAND_CONTACT.email}`} style={{ fontWeight: 700 }}>{BRAND_CONTACT.email}</a>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 14 }}>
                    <div className="icon-box icon-box-gold" style={{ marginBottom: 0, flexShrink: 0 }}><Phone size={19} /></div>
                    <div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', fontWeight: 600 }}>Phone</div>
                      <a href={`tel:${BRAND_CONTACT.phone.replace(/\s+/g, '')}`} style={{ fontWeight: 700 }}>{BRAND_CONTACT.phone}</a>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 14 }}>
                    <div className="icon-box" style={{ marginBottom: 0, flexShrink: 0 }}><MapPin size={19} /></div>
                    <div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', fontWeight: 600 }}>Office Address</div>
                      <div style={{ fontWeight: 700 }}>{BRAND_CONTACT.addressLine1}</div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>{BRAND_CONTACT.addressLine2}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 14 }}>
                    <div className="icon-box icon-box-gold" style={{ marginBottom: 0, flexShrink: 0 }}><Clock size={19} /></div>
                    <div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', fontWeight: 600 }}>Support Hours</div>
                      <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{BRAND_CONTACT.hours}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="alert alert-info">
                <ShieldCheck size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ fontSize: '0.84rem' }}>
                  <strong>Privacy Notice:</strong> Please do not send passwords, banking credentials,
                  or sensitive identity documents through this initial inquiry form.
                </span>
              </div>
            </div>

            <ConsultationForm defaultTopic={defaultTopic} />
          </div>
        </div>
      </section>
    </>
  );
}
