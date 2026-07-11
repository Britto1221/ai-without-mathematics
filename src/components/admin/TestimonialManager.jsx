import React from 'react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { EmptyState } from '../common/EmptyState.jsx';
import { Modal } from '../common/Modal.jsx';
import { supabase } from '../../lib/supabase.js';
import { useToast } from '../../hooks/useToast.jsx';

export function TestimonialManager() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('pending');
  const [deleting, setDeleting] = useState(null);
  const { pushToast } = useToast();

  const load = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase.from('testimonials').select('*').order('created_at', { ascending: false });
    if (error) pushToast(error.message, 'error');
    else setItems(data || []);
  }, [pushToast]);

  useEffect(() => { load(); }, [load]);
  const visible = useMemo(() => filter === 'all' ? items : items.filter((item) => item.status === filter), [filter, items]);

  async function update(item, changes, message) {
    const { error } = await supabase.from('testimonials').update({ ...changes, moderated_at: new Date().toISOString() }).eq('id', item.id);
    if (error) pushToast(error.message, 'error');
    else { pushToast(message, 'success'); load(); }
  }

  async function remove() {
    if (!deleting) return;
    const { error } = await supabase.from('testimonials').delete().eq('id', deleting.id);
    if (error) pushToast(error.message, 'error');
    else { pushToast('Review deleted.', 'success'); load(); }
    setDeleting(null);
  }

  return (
    <section className="admin-section">
      <div className="admin-section-header"><div><p className="section-kicker">Moderation</p><h2>Reader reviews</h2><p>Only approved reviews are visible on the public website.</p></div></div>
      <div className="segmented-control" aria-label="Filter reviews">
        {['pending', 'approved', 'rejected', 'all'].map((value) => <button type="button" className={filter === value ? 'is-active' : ''} aria-pressed={filter === value} onClick={() => setFilter(value)} key={value}>{value[0].toUpperCase() + value.slice(1)}</button>)}
      </div>
      {visible.length === 0 ? <EmptyState title="No reviews in this view" message="New website submissions appear under Pending." /> : (
        <div className="review-admin-list">
          {visible.map((item) => (
            <article className="review-admin-card" key={item.id}>
              <div className="review-admin-top"><div><strong>{item.name}</strong><span>{'\u2605'.repeat(item.rating)}{'\u2606'.repeat(5 - item.rating)}</span></div><span className={`content-status is-${item.status}`}>{item.status}</span></div>
              <blockquote>“{item.review}”</blockquote>
              <small>{new Date(item.created_at).toLocaleString()}</small>
              <div className="row-actions">
                {item.status !== 'approved' && <button type="button" onClick={() => update(item, { status: 'approved' }, 'Review approved.')}>Approve</button>}
                {item.status !== 'rejected' && <button type="button" onClick={() => update(item, { status: 'rejected', featured: false }, 'Review rejected.')}>Reject</button>}
                {item.status === 'approved' && <button type="button" onClick={() => update(item, { featured: !item.featured }, item.featured ? 'Review unfeatured.' : 'Review featured.')}>{item.featured ? 'Unfeature' : 'Feature'}</button>}
                <button type="button" onClick={() => setDeleting(item)}>Delete</button>
              </div>
            </article>
          ))}
        </div>
      )}
      <Modal open={Boolean(deleting)} title="Delete review?" confirmLabel="Delete" danger onClose={() => setDeleting(null)} onConfirm={remove}><p>This permanently removes the review.</p></Modal>
    </section>
  );
}
