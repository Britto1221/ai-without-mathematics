import React from 'react';
import { useEffect, useMemo, useState } from 'react';
import { Button } from '../common/Button.jsx';
import { Modal } from '../common/Modal.jsx';
import { EmptyState } from '../common/EmptyState.jsx';
import { supabase } from '../../lib/supabase.js';
import { escapeCsvValue } from '../../lib/validation.js';
import { useToast } from '../../hooks/useToast.jsx';

export function SubscriberTable() {
  const [subscribers, setSubscribers] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [deleting, setDeleting] = useState(null);
  const [error, setError] = useState('');
  const { pushToast } = useToast();
  const pageSize = 20;

  async function load() {
    if (!supabase) return;
    const { data, error: loadError } = await supabase.from('newsletter_subscribers').select('id,email,consent,source,created_at').order('created_at', { ascending: false }).limit(500);
    if (loadError) setError(loadError.message);
    else setSubscribers(data || []);
  }

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => subscribers.filter((subscriber) => subscriber.email.includes(search.trim().toLowerCase())), [subscribers, search]);
  const visible = filtered.slice(page * pageSize, page * pageSize + pageSize);

  async function deleteSubscriber() {
    if (!deleting) return;
    const { error: deleteError } = await supabase.from('newsletter_subscribers').delete().eq('id', deleting.id);
    if (deleteError) pushToast(deleteError.message, 'error');
    else pushToast('Subscriber deleted.', 'success');
    setDeleting(null);
    load();
  }

  function exportCsv() {
    const header = ['email', 'consent', 'source', 'created_at'];
    const rows = filtered.map((subscriber) => header.map((key) => escapeCsvValue(subscriber[key])).join(','));
    const blob = new Blob([[header.join(','), ...rows].join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'newsletter-subscribers.csv';
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="admin-section">
      <div className="admin-section-header">
        <div><h2>Subscribers</h2><p>Newsletter emails are visible only to approved admins.</p></div>
        <Button type="button" onClick={exportCsv} disabled={!filtered.length}>Export CSV</Button>
      </div>
      <label>Search subscribers<input value={search} onChange={(event) => { setSearch(event.target.value); setPage(0); }} /></label>
      {error && <EmptyState title="Subscribers could not load" message={error} />}
      {!error && filtered.length === 0 && <EmptyState title="No subscribers found" message="Subscriber data will appear after confirmed newsletter submissions." />}
      {visible.length > 0 && (
        <div className="table-wrap">
          <table><thead><tr><th>Email</th><th>Source</th><th>Created</th><th>Actions</th></tr></thead><tbody>
            {visible.map((subscriber) => <tr key={subscriber.id}><td>{subscriber.email}</td><td>{subscriber.source}</td><td>{new Date(subscriber.created_at).toLocaleString()}</td><td><button type="button" onClick={() => setDeleting(subscriber)}>Delete</button></td></tr>)}
          </tbody></table>
        </div>
      )}
      <div className="pager"><Button type="button" variant="secondary" disabled={page === 0} onClick={() => setPage((value) => value - 1)}>Previous</Button><span>Page {page + 1}</span><Button type="button" variant="secondary" disabled={(page + 1) * pageSize >= filtered.length} onClick={() => setPage((value) => value + 1)}>Next</Button></div>
      <Modal open={Boolean(deleting)} title="Delete subscriber?" confirmLabel="Delete" danger onClose={() => setDeleting(null)} onConfirm={deleteSubscriber}>
        <p>Delete this subscriber from the newsletter list?</p>
      </Modal>
    </section>
  );
}
