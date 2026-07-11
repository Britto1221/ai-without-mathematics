import React from 'react';
import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { DATE_RANGES } from '../../lib/constants.js';
import { supabase } from '../../lib/supabase.js';
import { EmptyState } from '../common/EmptyState.jsx';
import { LoadingSpinner } from '../common/LoadingSpinner.jsx';

const AnalyticsChart = lazy(() => import('./AnalyticsChart.jsx').then((module) => ({ default: module.AnalyticsChart })));

function startDate(range) {
  if (range === 'all') return null;
  const date = new Date();
  date.setDate(date.getDate() - Number(range));
  return date.toISOString();
}

export function AnalyticsOverview() {
  const [range, setRange] = useState('30');
  const [events, setEvents] = useState([]);
  const [subscribers, setSubscribers] = useState(0);
  const [platforms, setPlatforms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError('');
      if (!supabase) {
        setLoading(false);
        return;
      }
      let query = supabase.from('analytics_events').select('event_type,platform_id,platform_name,referrer_host,utm_source,created_at').order('created_at', { ascending: false }).limit(1000);
      const start = startDate(range);
      if (start) query = query.gte('created_at', start);
      const [eventResult, subscriberResult, platformResult] = await Promise.all([
        query,
        supabase.from('newsletter_subscribers').select('id', { count: 'exact', head: true }),
        supabase.from('purchase_platforms').select('id,name,enabled')
      ]);
      if (eventResult.error) setError(eventResult.error.message);
      setEvents(eventResult.data || []);
      setSubscribers(subscriberResult.count || 0);
      setPlatforms(platformResult.data || []);
      setLoading(false);
    }
    load();
  }, [range]);

  const summary = useMemo(() => {
    const pageViews = events.filter((event) => event.event_type === 'page_view').length;
    const clicks = events.filter((event) => event.event_type === 'platform_purchase_click').length;
    const ctr = pageViews ? `${((clicks / pageViews) * 100).toFixed(1)}%` : '0%';
    const activePlatforms = platforms.filter((platform) => platform.enabled).length;
    const ranking = events.filter((event) => event.event_type === 'platform_purchase_click').reduce((map, event) => {
      const key = event.platform_name || 'Unknown platform';
      map[key] = (map[key] || 0) + 1;
      return map;
    }, {});
    const mostClicked = Object.entries(ranking).sort((a, b) => b[1] - a[1])[0]?.[0] || 'None yet';
    const byDay = events.reduce((map, event) => {
      const date = new Date(event.created_at).toISOString().slice(0, 10);
      map[date] ||= { date, page_view: 0, platform_purchase_click: 0 };
      if (event.event_type === 'page_view' || event.event_type === 'platform_purchase_click') map[date][event.event_type] += 1;
      return map;
    }, {});
    return { pageViews, clicks, ctr, activePlatforms, mostClicked, chart: Object.values(byDay).reverse(), ranking };
  }, [events, platforms]);

  return (
    <section className="admin-section">
      <div className="admin-section-header">
        <div><h2>Analytics</h2><p>Real events stored in Supabase through the protected Vercel tracking endpoint.</p></div>
        <label>Date range<select value={range} onChange={(event) => setRange(event.target.value)}>{DATE_RANGES.map((item) => <option value={item.value} key={item.value}>{item.label}</option>)}</select></label>
      </div>
      {loading && <LoadingSpinner label="Loading analytics" />}
      {error && <EmptyState title="Analytics could not load" message={error} />}
      {!loading && !error && (
        <>
          <div className="metric-grid">
            <article><span>Total page views</span><strong>{summary.pageViews}</strong></article>
            <article><span>Total purchase clicks</span><strong>{summary.clicks}</strong></article>
            <article><span>Purchase CTR</span><strong>{summary.ctr}</strong></article>
            <article><span>Active platforms</span><strong>{summary.activePlatforms}</strong></article>
            <article><span>Most-clicked platform</span><strong>{summary.mostClicked}</strong></article>
            <article><span>Subscribers</span><strong>{subscribers}</strong></article>
          </div>
          <Suspense fallback={<LoadingSpinner label="Loading chart" />}>
            <AnalyticsChart data={summary.chart} />
          </Suspense>
          <div className="admin-columns">
            <div><h3>Platform click ranking</h3>{Object.entries(summary.ranking).length ? Object.entries(summary.ranking).map(([name, count]) => <p key={name}>{name}: {count}</p>) : <p>No purchase clicks yet.</p>}</div>
            <div><h3>Recent purchase-click activity</h3>{events.filter((event) => event.event_type === 'platform_purchase_click').slice(0, 8).map((event) => <p key={`${event.created_at}-${event.platform_name}`}>{event.platform_name || 'Unknown'} · {new Date(event.created_at).toLocaleString()}</p>)}</div>
          </div>
        </>
      )}
    </section>
  );
}
