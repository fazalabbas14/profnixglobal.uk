'use client';

import { useState } from 'react';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';

const TOPICS = [
  'General Inquiry',
  'Account Consultation',
  'Global Markets Brokerage',
  'Cryptocurrency & Digital Assets',
  'Private Client & VIP Desk'
];

export function ConsultationForm({ defaultTopic = 'Account Consultation' }) {
  const safeDefault = TOPICS.includes(defaultTopic) ? defaultTopic : 'General Inquiry';
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    topic: safeDefault,
    preferredTime: '',
    message: '',
    consent: false,
    website: '' // honeypot
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);
  const [confirmation, setConfirmation] = useState(null);

  const validate = () => {
    const next = {};
    if (form.fullName.trim().length < 2) next.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 12) {
      next.message = 'Please include a short summary (at least 12 characters).';
    }
    if (!form.consent) {
      next.consent = 'Please confirm you agree to our privacy notice.';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError(null);
    const localErrors = validate();
    if (Object.keys(localErrors).length > 0) {
      setErrors(localErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form)
      });
      const json = await res.json();
      if (!res.ok) {
        if (json.fieldErrors) setErrors(json.fieldErrors);
        throw new Error(json.message || 'Submission failed. Please check your entries.');
      }
      setConfirmation(json);
      setForm({
        fullName: '',
        email: '',
        phone: '',
        company: '',
        topic: safeDefault,
        preferredTime: '',
        message: '',
        consent: false,
        website: ''
      });
      setErrors({});
    } catch (err) {
      setServerError(err.message || 'Unable to reach the server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div className="card" style={{ padding: 34 }}>
        <div className="icon-box" style={{ background: 'var(--status-live-bg)', color: 'var(--status-live)' }}>
          <CheckCircle2 size={24} />
        </div>
        <h3 style={{ fontSize: '1.5rem' }}>Consultation Request Received</h3>
        <p style={{ marginTop: 10, color: 'var(--ink-secondary)' }}>
          {confirmation.message}
        </p>
        <div
          style={{
            marginTop: 20,
            padding: '14px 18px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)'
          }}
        >
          <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
            REFERENCE ID
          </div>
          <div className="mono" style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--bg-navy-900)', marginTop: 2 }}>
            {confirmation.referenceId}
          </div>
        </div>
        <button
          type="button"
          className="btn btn-outline btn-sm"
          style={{ marginTop: 22 }}
          onClick={() => setConfirmation(null)}
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form className="card" onSubmit={handleSubmit} noValidate aria-label="Book a consultation form">
      <h3 style={{ fontSize: '1.4rem', marginBottom: 6 }}>Book a Consultation</h3>
      <p style={{ color: 'var(--ink-secondary)', fontSize: '0.92rem', marginBottom: 24 }}>
        Share your requirements below and receive a personal reference confirmation for follow-up with our advisory desk.
      </p>

      {serverError && (
        <div className="alert alert-error" style={{ marginBottom: 18 }}>
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>{serverError}</span>
        </div>
      )}

      {/* Honeypot anti-spam field */}
      <div style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }} aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={handleChange} />
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label className="form-label" htmlFor="fullName">Full Name *</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            className={`form-input ${errors.fullName ? 'invalid' : ''}`}
            placeholder="Alex Morgan"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.fullName)}
            value={form.fullName}
            onChange={handleChange}
          />
          {errors.fullName && <span className="field-error">{errors.fullName}</span>}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="email">Business or Personal Email *</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={`form-input ${errors.email ? 'invalid' : ''}`}
            placeholder="name@company.com"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="phone">Phone (Optional)</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="form-input"
            placeholder="+44 20 7946 0000"
            value={form.phone}
            onChange={handleChange}
          />
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="company">Company / Organization (Optional)</label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            className="form-input"
            placeholder="Organization name"
            value={form.company}
            onChange={handleChange}
          />
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="topic">Consultation Topic *</label>
          <select id="topic" name="topic" className="form-select" value={form.topic} onChange={handleChange}>
            {TOPICS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor="preferredTime">Preferred Contact Window</label>
          <input
            id="preferredTime"
            name="preferredTime"
            type="text"
            className="form-input"
            placeholder="e.g., Weekdays 10:00–14:00 GMT"
            value={form.preferredTime}
            onChange={handleChange}
          />
        </div>

        <div className="form-field full">
          <label className="form-label" htmlFor="message">How Can Our Desk Help? *</label>
          <textarea
            id="message"
            name="message"
            className={`form-textarea ${errors.message ? 'invalid' : ''}`}
            placeholder="Tell us about your financial market, cryptocurrency, wallet, or brokerage inquiry..."
            required
            aria-required="true"
            aria-invalid={Boolean(errors.message)}
            value={form.message}
            onChange={handleChange}
          />
          {errors.message && <span className="field-error">{errors.message}</span>}
        </div>

        <div className="form-field full">
          <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: '0.86rem', color: 'var(--ink-secondary)', cursor: 'pointer' }}>
            <input
              type="checkbox"
              name="consent"
              checked={form.consent}
              onChange={handleChange}
              style={{ marginTop: 4, width: 16, height: 16, accentColor: 'var(--accent-blue)' }}
            />
            <span>
              I acknowledge that my inquiry details will be processed solely to respond to this
              consultation request, in accordance with the website owner&apos;s Privacy Policy.
            </span>
          </label>
          {errors.consent && <span className="field-error">{errors.consent}</span>}
        </div>
      </div>

      <button type="submit" className="btn btn-primary btn-lg" disabled={submitting} style={{ marginTop: 22, width: '100%' }}>
        <Send size={16} />
        {submitting ? 'Submitting Securely...' : 'Submit Consultation Request'}
      </button>
    </form>
  );
}
