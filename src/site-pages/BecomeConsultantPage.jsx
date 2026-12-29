'use client';

import { BadgeCheck, BriefcaseBusiness, Globe2, ShieldCheck } from 'lucide-react';
import { useSeo } from '../hooks/useSeo.js';
import { ConsultantApplicationForm } from '../components/forms/ConsultantApplicationForm.jsx';
import { BRAND_CONTACT } from '../data/siteContent.js';

export function BecomeConsultantPage() {
  useSeo({
    title: 'Become a Consultant',
    description: 'Apply to work with Profnix Global as a professional consultant across global markets, research, technology, and business services.'
  });
  return (
    <>
      <section className="page-banner"><div className="container"><div className="eyebrow eyebrow-light">Professional Network</div><h1>Become a Consultant</h1><p>Share your expertise and explore opportunities to collaborate with Profnix Global.</p></div></section>
      <section className="section"><div className="container"><div className="grid-2" style={{ gap: 'clamp(32px, 5vw, 60px)', alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="card"><div className="icon-box"><BriefcaseBusiness size={21} /></div><h2 style={{ fontSize: '1.25rem' }}>Who Can Apply?</h2><p style={{ marginTop: 8, color: 'var(--ink-secondary)' }}>We welcome experienced professionals with relevant knowledge, strong communication skills, and a commitment to responsible client service.</p></div>
          <div className="card"><div className="icon-box"><Globe2 size={21} /></div><h2 style={{ fontSize: '1.25rem' }}>Areas of Expertise</h2><p style={{ marginTop: 8, color: 'var(--ink-secondary)' }}>Global markets, foreign exchange, commodities, digital assets, financial research, risk and compliance, technology, and business development.</p></div>
          <div className="card"><div className="icon-box"><BadgeCheck size={21} /></div><h2 style={{ fontSize: '1.25rem' }}>Review Process</h2><p style={{ marginTop: 8, color: 'var(--ink-secondary)' }}>Submit your profile. Our team will review the information and contact shortlisted applicants using the email address or phone number supplied.</p></div>
          <div className="alert alert-info"><ShieldCheck size={18} style={{ flexShrink: 0, marginTop: 2 }} /><span style={{ fontSize: '0.84rem' }}>Do not include passwords, banking credentials, identity numbers, or confidential client information. For questions, contact <a href={`mailto:${BRAND_CONTACT.email}`}><strong>{BRAND_CONTACT.email}</strong></a>.</span></div>
        </div>
        <ConsultantApplicationForm />
      </div></div></section>
    </>
  );
}
