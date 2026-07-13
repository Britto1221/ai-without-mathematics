import React from 'react';
import { useCallback, useEffect, useState } from 'react';
import { Button } from '../common/Button.jsx';
import { EmptyState } from '../common/EmptyState.jsx';
import { Modal } from '../common/Modal.jsx';
import { supabase } from '../../lib/supabase.js';
import { isValidSlug } from '../../lib/validation.js';
import { useToast } from '../../hooks/useToast.jsx';

const EMPTY_POST = { title: '', slug: '', excerpt: '', body: '', cover_image_url: '', author_name: 'BRITTO', published: false };

function slugify(value) {
  return String(value || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function BlogManager() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState(EMPTY_POST);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const { pushToast } = useToast();

  const load = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase.from('blog_posts').select('*').order('created_at', { ascending: false });
    if (error) pushToast(error.message, 'error');
    else setPosts(data || []);
  }, [pushToast]);

  useEffect(() => { load(); }, [load]);

  function validate() {
    const next = {};
    if (form.title.trim().length < 3) next.title = 'Use at least 3 characters.';
    if (!isValidSlug(form.slug)) next.slug = 'Use lowercase letters, numbers, and hyphens.';
    if (form.excerpt.trim().length < 20) next.excerpt = 'Use at least 20 characters.';
    if (form.body.trim().length < 50) next.body = 'Use at least 50 characters.';
    if (imageFile && !['image/jpeg', 'image/png', 'image/webp'].includes(imageFile.type)) next.cover_image_url = 'Upload a JPG, PNG, or WebP image.';
    if (imageFile && imageFile.size > 5 * 1024 * 1024) next.cover_image_url = 'Images must be 5 MB or smaller.';
    if (!form.author_name.trim()) next.author_name = 'Author name is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function save(event) {
    event.preventDefault();
    if (!validate() || !supabase) return;
    setLoading(true);
    let coverImageUrl = form.cover_image_url.trim() || null;
    if (imageFile) {
      const extension = imageFile.name.split('.').pop()?.toLowerCase() || 'jpg';
      const path = `${crypto.randomUUID()}.${extension}`;
      const { error: uploadError } = await supabase.storage.from('blog-images').upload(path, imageFile, { cacheControl: '3600', upsert: false });
      if (uploadError) {
        pushToast(`Image upload failed: ${uploadError.message}`, 'error');
        setLoading(false);
        return;
      }
      coverImageUrl = supabase.storage.from('blog-images').getPublicUrl(path).data.publicUrl;
    }
    const payload = {
      title: form.title.trim(),
      slug: form.slug.trim(),
      excerpt: form.excerpt.trim(),
      body: form.body.trim(),
      cover_image_url: coverImageUrl,
      author_name: form.author_name.trim(),
      published: form.published,
      published_at: form.published ? (editing?.published_at || new Date().toISOString()) : null
    };
    const query = editing
      ? supabase.from('blog_posts').update(payload).eq('id', editing.id)
      : supabase.from('blog_posts').insert(payload);
    const { error } = await query;
    if (error) pushToast(error.message, 'error');
    else {
      pushToast(editing ? 'Blog post updated.' : 'Blog post created.', 'success');
      setForm(EMPTY_POST);
      setEditing(null);
      setImageFile(null);
      setImagePreview('');
      setErrors({});
      load();
    }
    setLoading(false);
  }

  function edit(post) {
    setEditing(post);
    setForm({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      body: post.body,
      cover_image_url: post.cover_image_url || '',
      author_name: post.author_name,
      published: post.published
    });
    setImageFile(null);
    setImagePreview(post.cover_image_url || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function remove() {
    if (!deleting || !supabase) return;
    const { error } = await supabase.from('blog_posts').delete().eq('id', deleting.id);
    if (error) pushToast(error.message, 'error');
    else {
      pushToast('Blog post deleted.', 'success');
      if (editing?.id === deleting.id) { setEditing(null); setForm(EMPTY_POST); }
      load();
    }
    setDeleting(null);
  }

  return (
    <section className="admin-section">
      <div className="admin-section-header"><div><p className="section-kicker">Publishing</p><h2>{editing ? 'Edit article' : 'Create an article'}</h2><p>Published posts appear automatically in the public blog section.</p></div></div>
      <form className="admin-form blog-editor" onSubmit={save} noValidate>
        <div className="form-grid">
          <label>Title<input value={form.title} maxLength="140" onChange={(event) => setForm((current) => ({ ...current, title: event.target.value, slug: current.slug || slugify(event.target.value) }))} />{errors.title && <span className="form-error">{errors.title}</span>}</label>
          <label>Slug<input value={form.slug} maxLength="160" onChange={(event) => setForm((current) => ({ ...current, slug: slugify(event.target.value) }))} />{errors.slug && <span className="form-error">{errors.slug}</span>}</label>
          <label>Author<input value={form.author_name} maxLength="80" onChange={(event) => setForm((current) => ({ ...current, author_name: event.target.value }))} />{errors.author_name && <span className="form-error">{errors.author_name}</span>}</label>
          <label className="blog-image-upload">Cover image
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => {
              const file = event.target.files?.[0] || null;
              setImageFile(file);
              setImagePreview(file ? URL.createObjectURL(file) : form.cover_image_url);
            }} />
            <span>JPG, PNG, or WebP. Maximum 5 MB.</span>
            {errors.cover_image_url && <span className="form-error">{errors.cover_image_url}</span>}
          </label>
        </div>
        {imagePreview && <div className="blog-image-preview"><img src={imagePreview} alt="Selected blog cover preview" /><button type="button" onClick={() => { setImageFile(null); setImagePreview(''); setForm((current) => ({ ...current, cover_image_url: '' })); }}>Remove image</button></div>}
        <label>Excerpt<textarea className="excerpt-input" value={form.excerpt} maxLength="320" onChange={(event) => setForm((current) => ({ ...current, excerpt: event.target.value }))} />{errors.excerpt && <span className="form-error">{errors.excerpt}</span>}</label>
        <label>Article body<textarea className="blog-body-input" value={form.body} maxLength="30000" onChange={(event) => setForm((current) => ({ ...current, body: event.target.value }))} placeholder="Separate paragraphs with a blank line." />{errors.body && <span className="form-error">{errors.body}</span>}</label>
        <label className="checkbox-label"><input type="checkbox" checked={form.published} onChange={(event) => setForm((current) => ({ ...current, published: event.target.checked }))} /> Publish this article</label>
        <div className="form-actions"><Button type="submit" disabled={loading}>{loading ? 'Saving...' : editing ? 'Update Article' : 'Create Article'}</Button>{editing && <Button type="button" variant="secondary" onClick={() => { setEditing(null); setForm(EMPTY_POST); setErrors({}); setImageFile(null); setImagePreview(''); }}>Cancel Edit</Button>}</div>
      </form>

      <div className="admin-section-header"><div><h2>All articles</h2><p>Drafts remain private until published.</p></div></div>
      {posts.length === 0 ? <EmptyState title="No blog posts yet" message="Create the first article using the editor above." /> : (
        <div className="content-admin-grid">
          {posts.map((post) => (
            <article className="content-admin-card" key={post.id}>
              <span className={`content-status ${post.published ? 'is-published' : ''}`}>{post.published ? 'Published' : 'Draft'}</span>
              <h3>{post.title}</h3><p>{post.excerpt}</p><small>/{post.slug}</small>
              <div className="row-actions"><button type="button" onClick={() => edit(post)}>Edit</button><button type="button" onClick={() => setDeleting(post)}>Delete</button></div>
            </article>
          ))}
        </div>
      )}
      <Modal open={Boolean(deleting)} title="Delete article?" confirmLabel="Delete" danger onClose={() => setDeleting(null)} onConfirm={remove}><p>This permanently removes the article from the site and admin history.</p></Modal>
    </section>
  );
}
