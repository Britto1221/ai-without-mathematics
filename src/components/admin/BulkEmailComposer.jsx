import React from 'react';
import { useState } from 'react';
import { Button } from '../common/Button.jsx';
import { Modal } from '../common/Modal.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import { useToast } from '../../hooks/useToast.jsx';

export function BulkEmailComposer() {
  const { session } = useAuth();
  const { pushToast } = useToast();
  const [subject, setSubject] = useState('');
  const [text, setText] = useState('');
  const [preflight, setPreflight] = useState(null);
  const [confirmation, setConfirmation] = useState('');
  const [campaignId, setCampaignId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function request(payload) {
    const response = await fetch('/api/send-bulk-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.access_token || ''}`
      },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok || !data.ok) throw new Error(data.error || 'Campaign request failed.');
    return data;
  }

  async function reviewCampaign(event) {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await request({ mode: 'preflight', subject, text });
      setCampaignId(crypto.randomUUID());
      setConfirmation('');
      setPreflight(data);
    } catch (reviewError) {
      setError(reviewError.message);
    } finally {
      setLoading(false);
    }
  }

  async function sendCampaign() {
    if (!preflight) return;
    setLoading(true);
    setError('');
    try {
      const data = await request({
        mode: 'send',
        subject,
        text,
        campaign_id: campaignId,
        confirmation
      });
      pushToast(`Campaign sent to ${data.sent_count} subscribers.`, 'success');
      setPreflight(null);
      setConfirmation('');
      setCampaignId('');
      setSubject('');
      setText('');
    } catch (sendError) {
      setError(sendError.message);
      setPreflight(null);
      pushToast(sendError.message, 'error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="admin-section campaign-section">
      <div className="admin-section-header">
        <div>
          <p className="section-kicker">Email Campaign</p>
          <h2>Write once. Verify twice. Send privately.</h2>
          <p>Every eligible subscriber receives an individual email with an unsubscribe link. Addresses are never exposed to other recipients.</p>
        </div>
      </div>

      <div className="campaign-safety" aria-label="Campaign safeguards">
        <span><strong>Admin only</strong>Verified session and allowlist</span>
        <span><strong>Preflight</strong>Fresh recipient count before send</span>
        <span><strong>Protected</strong>Cooldown, idempotency, and audit log</span>
      </div>

      <form className="admin-form campaign-composer" onSubmit={reviewCampaign} noValidate>
        <label htmlFor="campaign-subject">
          Subject
          <input id="campaign-subject" value={subject} maxLength="120" onChange={(event) => setSubject(event.target.value)} placeholder="A clear reason to open this email" required />
          <span className="field-counter">{subject.length} / 120</span>
        </label>
        <label htmlFor="campaign-message">
          Message
          <textarea id="campaign-message" value={text} maxLength="12000" onChange={(event) => setText(event.target.value)} placeholder="Write the update in simple, useful language." required />
          <span className="field-counter">{text.length} / 12000</span>
        </label>
        <div className="campaign-compose-footer">
          <p className="fine-print">Plain text is converted into a clean, accessible email. A campaign cannot be sent without the server preflight and exact confirmation phrase.</p>
          <Button type="submit" disabled={loading}>{loading ? 'Checking...' : 'Review Send'}</Button>
        </div>
        <p className="form-error" aria-live="polite">{error}</p>
      </form>

      <Modal
        open={Boolean(preflight)}
        title="Final campaign check"
        confirmLabel={loading ? 'Sending...' : `Send to ${preflight?.recipient_count || 0}`}
        confirmDisabled={loading || confirmation !== preflight?.confirmation_phrase}
        onClose={() => { if (!loading) setPreflight(null); }}
        onConfirm={sendCampaign}
      >
        <div className="campaign-confirmation">
          <p>This action will send <strong>{preflight?.recipient_count}</strong> individual emails. It cannot be recalled after the provider accepts it.</p>
          <label htmlFor="campaign-confirmation">Type <strong>{preflight?.confirmation_phrase}</strong> to continue.
            <input id="campaign-confirmation" value={confirmation} onChange={(event) => setConfirmation(event.target.value)} autoComplete="off" />
          </label>
        </div>
      </Modal>
    </section>
  );
}
