import React from 'react';
import { useState } from 'react';
import { Button } from '../common/Button.jsx';
import { EmptyState } from '../common/EmptyState.jsx';
import { Modal } from '../common/Modal.jsx';
import { PlatformForm } from './PlatformForm.jsx';
import { usePlatforms } from '../../hooks/usePlatforms.js';
import { useToast } from '../../hooks/useToast.jsx';
import { supabase, getMissingEnvMessage } from '../../lib/supabase.js';

export function PlatformTable() {
  const { platforms, loading, error, retry } = usePlatforms({ admin: true });
  const { pushToast } = useToast();
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(null);

  async function savePlatform(platform) {
    if (!supabase) {
      pushToast(getMissingEnvMessage(), 'error');
      return;
    }
    setSaving(true);
    const request = editing?.id
      ? supabase.from('purchase_platforms').update(platform).eq('id', editing.id)
      : supabase.from('purchase_platforms').insert(platform);
    const { error: saveError } = await request;
    setSaving(false);
    if (saveError) {
      pushToast(saveError.message, 'error');
      return;
    }
    pushToast('Platform saved.', 'success');
    setEditing(null);
    retry();
  }

  async function deletePlatform() {
    if (!supabase || !deleting) return;
    const { error: deleteError } = await supabase.from('purchase_platforms').delete().eq('id', deleting.id);
    if (deleteError) pushToast(deleteError.message, 'error');
    else pushToast('Platform deleted.', 'success');
    setDeleting(null);
    retry();
  }

  async function move(platform, direction) {
    const nextOrder = Number(platform.sort_order || 0) + direction;
    const { error: moveError } = await supabase.from('purchase_platforms').update({ sort_order: nextOrder }).eq('id', platform.id);
    if (moveError) pushToast(moveError.message, 'error');
    else retry();
  }

  return (
    <section className="admin-section">
      <div className="admin-section-header">
        <div><h2>Purchase Platforms</h2><p>Add, edit, enable, disable, feature, delete, and reorder purchase cards.</p></div>
        <Button type="button" onClick={() => setEditing({})}>Add Platform</Button>
      </div>
      {editing && <PlatformForm platform={editing.id ? editing : null} existingSlugs={platforms.map((p) => p.slug)} onSubmit={savePlatform} onCancel={() => setEditing(null)} saving={saving} />}
      {loading && <p>Loading platforms...</p>}
      {error && <EmptyState title="Could not load platforms" message={error} action={<Button type="button" onClick={retry}>Retry</Button>} />}
      {!loading && !error && platforms.length === 0 && <EmptyState title="No platforms yet" message="Add the first purchase platform when a real purchase URL is ready." />}
      {platforms.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Format</th><th>Status</th><th>Order</th><th>Actions</th></tr></thead>
            <tbody>
              {platforms.map((platform) => (
                <tr key={platform.id}>
                  <td><strong>{platform.name}</strong><br /><span>{platform.slug}</span></td>
                  <td>{platform.format || platform.badge}</td>
                  <td>{platform.enabled ? 'Enabled' : 'Disabled'}{platform.featured ? ' · Featured' : ''}</td>
                  <td>{platform.sort_order}</td>
                  <td className="row-actions">
                    <button type="button" onClick={() => move(platform, -1)}>Up</button>
                    <button type="button" onClick={() => move(platform, 1)}>Down</button>
                    <button type="button" onClick={() => setEditing(platform)}>Edit</button>
                    <button type="button" onClick={() => setDeleting(platform)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Modal open={Boolean(deleting)} title="Delete platform?" confirmLabel="Delete" danger onClose={() => setDeleting(null)} onConfirm={deletePlatform}>
        <p>Delete {deleting?.name}? This cannot be undone.</p>
      </Modal>
    </section>
  );
}
