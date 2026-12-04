'use client';

import { useState } from 'react';
import { AlertTriangle, ArrowUpRight, CheckCircle2, XCircle } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';

const INITIAL_VALUES = {
  name: '',
  email: '',
  subject: '',
  projectType: 'Web Application',
  budget: '',
  message: '',
  website: '', // Hidden honeypot field for spam bots
};

const PROJECT_TYPES = [
  'Web Application',
  'Design System',
  'Editorial Website / Storefront',
  'Frontend Audit / Advisory',
  'Other',
];

const BUDGET_RANGES = [
  '',
  'Under $3,000',
  '$3,000 — $7,500',
  '$7,500 — $15,000',
  '$15,000+',
];

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a short subject line.';
  }

  if (!values.projectType.trim()) {
    errors.projectType = 'Please choose a project type.';
  }

  if (!values.message.trim() || values.message.trim().length < 5) {
    errors.message = 'Please write a short message (at least 5 characters).';
  }

  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | invalid | submitting | success | error | unconfigured | wrong_url
  const [statusNote, setStatusNote] = useState('');

  const webhookUrl = (PORTFOLIO.googleSheetWebAppUrl || '').trim();
  const isConfigured = Boolean(webhookUrl);
  const isSheetLinkInsteadOfAppsScript =
    isConfigured && webhookUrl.includes('docs.google.com/spreadsheets');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'invalid' || status === 'error') {
      setStatus('idle');
      setStatusNote('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Ignore bot submissions only when the honeypot was filled programmatically.
    if (values.website.trim() !== '') {
      return;
    }

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('invalid');
      setStatusNote('Please fix the highlighted fields above before submitting.');
      return;
    }

    if (!isConfigured) {
      setStatus('unconfigured');
      return;
    }

    if (isSheetLinkInsteadOfAppsScript) {
      setStatus('wrong_url');
      return;
    }

    setStatus('submitting');
    setStatusNote('');

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      projectType: values.projectType,
      budget: values.budget || 'Not specified',
      message: values.message.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      await fetch(webhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });

      setStatus('success');
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch (err) {
      setStatus('error');
      setStatusNote(err && err.message ? err.message : 'Network request failed.');
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      {!isConfigured && (
        <div className="form-alert form-alert--warning" role="status">
          <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
          <div>
            <strong>Contact endpoint not configured yet.</strong> Paste your deployed Google Apps
            Script Web App URL (<code>https://script.google.com/macros/s/.../exec</code>) into{' '}
            <code>PORTFOLIO.googleSheetWebAppUrl</code> in <code>src/data/portfolio.js</code>.
          </div>
        </div>
      )}

      {isSheetLinkInsteadOfAppsScript && (
        <div className="form-alert form-alert--warning" role="alert">
          <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
          <div>
            <strong>Wrong URL format detected:</strong> You pasted a Google Sheet link (
            <code>docs.google.com/spreadsheets/...</code>). Replace it with your deployed{' '}
            <strong>Apps Script Web App URL</strong> (
            <code>https://script.google.com/macros/s/.../exec</code>) in{' '}
            <code>src/data/portfolio.js</code>.
          </div>
        </div>
      )}

      {/* Hidden spam honeypot — uses non-autofillable attributes so browser autofill won't block humans */}
      <div className="form-honeypot" aria-hidden="true">
        <label htmlFor="hp-website">Website</label>
        <input
          id="hp-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="new-password"
          value={values.website}
          onChange={handleChange}
        />
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="contact-name" className="form-label">
            Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={values.name}
            onChange={handleChange}
            placeholder="Your full name"
            className={`form-input ${errors.name ? 'form-input--error' : ''}`}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <span className="form-error">{errors.name}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="contact-email" className="form-label">
            Email *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className={`form-input ${errors.email ? 'form-input--error' : ''}`}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="contact-subject" className="form-label">
          Subject *
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={values.subject}
          onChange={handleChange}
          placeholder="e.g. Next.js storefront rebuild for Q2 launch"
          className={`form-input ${errors.subject ? 'form-input--error' : ''}`}
          aria-invalid={Boolean(errors.subject)}
        />
        {errors.subject && <span className="form-error">{errors.subject}</span>}
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="contact-project-type" className="form-label">
            Project Type *
          </label>
          <select
            id="contact-project-type"
            name="projectType"
            value={values.projectType}
            onChange={handleChange}
            className={`form-select ${errors.projectType ? 'form-input--error' : ''}`}
          >
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.projectType && <span className="form-error">{errors.projectType}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="contact-budget" className="form-label">
            Budget (Optional)
          </label>
          <select
            id="contact-budget"
            name="budget"
            value={values.budget}
            onChange={handleChange}
            className="form-select"
          >
            {BUDGET_RANGES.map((range) => (
              <option key={range || 'none'} value={range}>
                {range || 'Select a range (optional)'}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="contact-message" className="form-label">
          Message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={values.message}
          onChange={handleChange}
          placeholder="Tell me about your timeline, goals, and what you are building..."
          className={`form-textarea ${errors.message ? 'form-input--error' : ''}`}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && <span className="form-error">{errors.message}</span>}
      </div>

      {status === 'invalid' && (
        <div className="form-alert form-alert--error" role="alert">
          <XCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
          <div>{statusNote}</div>
        </div>
      )}

      {status === 'unconfigured' && (
        <div className="form-alert form-alert--warning" role="alert">
          <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
          <div>
            <strong>Submission paused:</strong> No Google Apps Script Web App URL is set in{' '}
            <code>src/data/portfolio.js</code>.
          </div>
        </div>
      )}

      {status === 'wrong_url' && (
        <div className="form-alert form-alert--warning" role="alert">
          <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
          <div>
            <strong>Invalid endpoint URL:</strong> Use the deployed Apps Script Web App URL (
            <code>https://script.google.com/macros/s/.../exec</code>), not the Google Sheet link.
          </div>
        </div>
      )}

      {status === 'success' && (
        <div className="form-alert form-alert--success" role="status">
          <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
          <div>
            <strong>Inquiry sent.</strong> Thank you for reaching out—your message has been recorded
            in Google Sheets and I will reply within one business day.
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className="form-alert form-alert--error" role="alert">
          <XCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
          <div>
            <strong>Could not send your message.</strong> {statusNote || 'Please verify your Google Apps Script deployment URL and try again.'}
          </div>
        </div>
      )}

      <div>
        <button
          type="submit"
          className="btn btn--primary"
          disabled={status === 'submitting'}
        >
          <span>{status === 'submitting' ? 'Sending Inquiry...' : 'Send Inquiry'}</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}