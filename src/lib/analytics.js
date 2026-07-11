import { isAllowedAnalyticsEvent } from './validation.js';

const SESSION_KEY = 'awm_session';
let pageViewSent = false;

function getSessionId() {
  try {
    const existing = sessionStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const next = crypto.randomUUID();
    sessionStorage.setItem(SESSION_KEY, next);
    return next;
  } catch {
    return '';
  }
}

function doNotTrackEnabled() {
  return navigator.doNotTrack === '1' || window.doNotTrack === '1';
}

export function trackEvent(eventName, eventData = {}, options = {}) {
  if (!isAllowedAnalyticsEvent(eventName)) return;
  if (doNotTrackEnabled()) return;
  if (eventName === 'page_view' && pageViewSent) return;
  if (eventName === 'page_view') pageViewSent = true;

  const payload = {
    event_type: eventName,
    path: window.location.pathname,
    referrer: document.referrer,
    session_id: getSessionId(),
    metadata: eventData
  };

  const body = JSON.stringify(payload);
  try {
    if (options.beacon !== false && navigator.sendBeacon) {
      const blob = new Blob([body], { type: 'application/json' });
      if (navigator.sendBeacon('/api/track', blob)) return;
    }
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true
    }).catch(() => {});
  } catch {
    // Analytics must never interrupt public navigation.
  }
}
