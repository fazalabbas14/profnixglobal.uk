'use client';

import { useState } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';

const initialForm = {
  fullName: '', email: '', phone: '', location: '', expertise: '', yearsExperience: '',
  linkedinUrl: '', portfolioUrl: '', certifications: '', message: '', consent: false, website: ''
};

export function ConsultantApplicationForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  const change = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setServerError('');
    const next = {};
    if (form.fullName.trim().length < 2) next.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Please enter a valid email.';
    if (!form.location.trim()) next.location = 'Please enter your location.';
    if (!form.expertise.trim()) next.expertise = 'Please select your area of expertise.';
    if (!form.yearsExperience || Number(form.yearsExperience) < 0) next.yearsExperience = 'Please enter your years of experience.';
    if (form.message.trim().length < 30) next.message = 'Please provide at least 30 characters about your experience.';
    if (!form.consent) next.consent = 'Please confirm the privacy notice.';
    if (Object.keys(next).length) { setErrors(next); return; }

    setSubmitting(true);
    try {
      const response = await fetch('/api/consultant-applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form)
      });
      const result = await response.json();
      if (!response.ok) {
        if (result.fieldErrors) setErrors(result.fieldErrors);
        throw new Error(result.message || 'Your application could not be submitted.');
      }
      setConfirmation(result);
      setForm(initialForm);
    } catch (error) {
      setServerError(error instanceof Error ? error.message : 'Unable to submit your application. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) return (
    <div className="card" style={{ padding: 34 }}>
      <div className="icon-box" style={{ background: 'var(--status-live-bg)', color: 'var(--status-live)' }}><CheckCircle2 size={24} /></div>
      <h2 style={{ fontSize: '1.5rem' }}>Application Received</h2>
      <p style={{ marginTop: 10, color: 'var(--ink-secondary)' }}>{confirmation.message}</p>
      <div style={{ marginTop: 20, padding: '14px 18px', borderRadius: 'var(--radius-md)', background: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}>
        <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>APPLICATION REFERENCE</div>
        <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 2 }}>{confirmation.referenceId}</div>
      </div>
      <button type="button" className="btn btn-outline btn-sm" style={{ marginTop: 22 }} onClick={() => setConfirmation(null)}>Submit Another Application</button>
    </div>
  );

  const field = (name) => errors[name] ? 'form-input invalid' : 'form-input';
  return (
    <form className="card" onSubmit={submit} noValidate aria-label="Become a consultant application form">
      <h2 style={{ fontSize: '1.4rem', marginBottom: 6 }}>Consultant Application</h2>
      <p style={{ color: 'var(--ink-secondary)', fontSize: '0.92rem', marginBottom: 24 }}>Share your professional background and the services you can offer. Our team will review your details.</p>
      {serverError && <div className="alert alert-error" style={{ marginBottom: 18 }}><AlertCircle size={18} /> <span>{serverError}</span></div>}
      <div style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }} aria-hidden="true">
        <label htmlFor="consultant-website">Website</label><input id="consultant-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={change} />
      </div>
      <div className="form-grid">
        <div className="form-field"><label className="form-label" htmlFor="fullName">Full Name *</label><input id="fullName" name="fullName" className={field('fullName')} autoComplete="name" value={form.fullName} onChange={change} required />{errors.fullName && <span className="field-error">{errors.fullName}</span>}</div>
        <div className="form-field"><label className="form-label" htmlFor="email">Email Address *</label><input id="email" name="email" type="email" className={field('email')} autoComplete="email" value={form.email} onChange={change} required />{errors.email && <span className="field-error">{errors.email}</span>}</div>
        <div className="form-field"><label className="form-label" htmlFor="phone">Phone Number</label><input id="phone" name="phone" type="tel" className="form-input" autoComplete="tel" value={form.phone} onChange={change} /></div>
        <div className="form-field"><label className="form-label" htmlFor="location">Location / Country *</label><input id="location" name="location" className={field('location')} placeholder="City, Country" value={form.location} onChange={change} required />{errors.location && <span className="field-error">{errors.location}</span>}</div>
        <div className="form-field"><label className="form-label" htmlFor="expertise">Area of Expertise *</label><select id="expertise" name="expertise" className="form-select" value={form.expertise} onChange={change} required><option value="">Select expertise</option><option>Forex & Currency Markets</option><option>Commodities & Precious Metals</option><option>Equities & Global Indices</option><option>Digital Assets & Blockchain</option><option>Financial Research & Analysis</option><option>Risk & Compliance</option><option>Technology & Product</option><option>Business Development</option><option>Other</option></select>{errors.expertise && <span className="field-error">{errors.expertise}</span>}</div>
        <div className="form-field"><label className="form-label" htmlFor="yearsExperience">Years of Experience *</label><input id="yearsExperience" name="yearsExperience" type="number" min="0" max="60" className={field('yearsExperience')} value={form.yearsExperience} onChange={change} required />{errors.yearsExperience && <span className="field-error">{errors.yearsExperience}</span>}</div>
        <div className="form-field"><label className="form-label" htmlFor="linkedinUrl">LinkedIn Profile</label><input id="linkedinUrl" name="linkedinUrl" type="url" className="form-input" placeholder="https://linkedin.com/in/..." value={form.linkedinUrl} onChange={change} /></div>
        <div className="form-field"><label className="form-label" htmlFor="portfolioUrl">Portfolio / Website</label><input id="portfolioUrl" name="portfolioUrl" type="url" className="form-input" placeholder="https://..." value={form.portfolioUrl} onChange={change} /></div>
        <div className="form-field full"><label className="form-label" htmlFor="certifications">Certifications / Qualifications</label><input id="certifications" name="certifications" className="form-input" placeholder="Relevant degrees, licenses, certifications" value={form.certifications} onChange={change} /></div>
        <div className="form-field full"><label className="form-label" htmlFor="message">Professional Summary *</label><textarea id="message" name="message" className={errors.message ? 'form-textarea invalid' : 'form-textarea'} rows={5} placeholder="Describe your experience, services, and why you would like to work with Profnix Global." value={form.message} onChange={change} required />{errors.message && <span className="field-error">{errors.message}</span>}</div>
        <div className="form-field full"><label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: '0.86rem', color: 'var(--ink-secondary)', cursor: 'pointer' }}><input type="checkbox" name="consent" checked={form.consent} onChange={change} style={{ marginTop: 4, width: 16, height: 16, accentColor: 'var(--accent-blue)' }} /><span>I acknowledge that the information supplied may be processed to review this consultant application in accordance with the Privacy Policy.</span></label>{errors.consent && <span className="field-error">{errors.consent}</span>}</div>
      </div>
      <button type="submit" className="btn btn-primary btn-lg" disabled={submitting} style={{ marginTop: 22, width: '100%' }}><Send size={16} />{submitting ? 'Submitting Application…' : 'Submit Consultant Application'}</button>
    </form>
  );
}
