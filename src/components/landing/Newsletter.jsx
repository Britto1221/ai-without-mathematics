import React from 'react';
import { useState } from 'react';
import { isValidEmail, normalizeEmail } from '../../lib/validation.js';
import { trackEvent } from '../../lib/analytics.js';
import { Button } from '../common/Button.jsx';

export function Newsletter({ settings }) {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (settings.newsletter_enabled === false) return null;

  async function submit(event) {
    event.preventDefault();
    setMessage('');
    setError('');
    const normalized = normalizeEmail(email);
    if (!isValidEmail(normalized)) {
      setError('Enter a valid email address.');
      return;
    }
    if (!consent) {
      setError('Please confirm that you want to receive updates.');
      return;
    }
    setLoading(true);
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: normalized, consent, company, source: 'landing_page' })
      });
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error(data.error || 'Subscription failed.');
      trackEvent('newsletter_submit');
      setMessage('Thanks. You are subscribed for launch updates and practical AI resources.');
      setEmail('');
      setConsent(false);
    } catch (submitError) {
      setError(submitError.message || 'Subscription could not be completed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="section section-tinted newsletter-section" id="newsletter" aria-labelledby="newsletter-title">
      <div className="container newsletter-layout">
        <div>
          <p className="section-kicker">Five Minutes for Better AI</p>
          <h2 id="newsletter-title">One useful AI idea, delivered directly to you.</h2>
          <p className="fine-print">Your email is used only for book updates. Unsubscribe support should be configured in your email service.</p>
        </div>
        <form className="newsletter-form" onSubmit={submit} noValidate>
          <label htmlFor="email">Email address</label>
          <input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} aria-describedby="newsletter-status" required />
          <label className="checkbox-label"><input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} /> I agree to receive occasional book and AI learning updates.</label>
          <label className="honeypot">Company <input tabIndex="-1" autoComplete="off" value={company} onChange={(event) => setCompany(event.target.value)} /></label>
          <Button type="submit" disabled={loading}>{loading ? 'Subscribing...' : 'Notify Me'}</Button>
          <p id="newsletter-status" className={error ? 'form-error' : 'status-message'} aria-live="polite">{error || message}</p>
        </form>
      </div>
    </section>
  );
}
