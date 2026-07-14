'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { trackEvent } from '@/lib/analytics.js';
import { isValidEmail, normalizeEmail } from '@/lib/validation.js';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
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
        body: JSON.stringify({ email: normalized, consent, company, source: 'website' })
      });
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error(data.error || 'Subscription failed.');
      trackEvent('newsletter_submit');
      setMessage('Thanks. You are subscribed for practical AI updates.');
      setEmail('');
      setConsent(false);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Subscription could not be completed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="newsletter-form" onSubmit={submit} noValidate>
      <label htmlFor="newsletter-email">Email address</label>
      <input
        id="newsletter-email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        aria-describedby="newsletter-status"
        required
      />
      <label className="checkbox-label">
        <input
          type="checkbox"
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
        />
        I agree to receive occasional book and AI learning updates.
      </label>
      <label className="honeypot">
        Company
        <input tabIndex={-1} autoComplete="off" value={company} onChange={(event) => setCompany(event.target.value)} />
      </label>
      <button className="button button-primary" type="submit" disabled={loading}>
        {loading ? 'Subscribing...' : 'Subscribe for Updates'}
      </button>
      <p id="newsletter-status" className={error ? 'form-error' : 'status-message'} aria-live="polite">
        {error || message}
      </p>
    </form>
  );
}
