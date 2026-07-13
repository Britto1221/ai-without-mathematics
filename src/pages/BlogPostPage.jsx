import React from 'react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BOOK } from '../lib/constants.js';
import { supabase } from '../lib/supabase.js';
import { LoadingSpinner } from '../components/common/LoadingSpinner.jsx';
import { EmptyState } from '../components/common/EmptyState.jsx';
import { ThemeToggle } from '../components/common/ThemeToggle.jsx';
import { applyPageMetadata, SITE_URL, SOCIAL_IMAGE_URL } from '../lib/seo.js';

export function BlogPostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!supabase) {
        setLoading(false);
        return;
      }
      const { data } = await supabase.from('blog_posts').select('title,excerpt,body,cover_image_url,author_name,published_at').eq('slug', slug).eq('published', true).maybeSingle();
      setPost(data || null);
      setLoading(false);
    }
    load();
  }, [slug]);

  useEffect(() => {
    if (!post) return;
    applyPageMetadata({
      title: `${post.title} | AI Without Mathematics`,
      description: post.excerpt,
      url: `${SITE_URL}/blog/${encodeURIComponent(slug)}`,
      image: post.cover_image_url || SOCIAL_IMAGE_URL,
      type: 'article'
    });
  }, [post, slug]);

  return (
    <main className="article-page">
      <header className="article-header"><Link to="/">{BOOK.title}</Link><ThemeToggle /></header>
      {loading && <div className="article-state"><LoadingSpinner /></div>}
      {!loading && !post && <div className="article-state"><EmptyState title="Article not found" message="This post may be unpublished or the link may be incorrect." action={<Link className="button button-primary" to="/">Back to the Book</Link>} /></div>}
      {post && (
        <article className="article-content">
          <Link className="article-back" to="/">&larr; Back to the book</Link>
          <p className="section-kicker">AI Without Mathematics Blog</p>
          <h1>{post.title}</h1>
          <p className="article-deck">{post.excerpt}</p>
          <p className="article-byline">By {post.author_name} · {post.published_at ? new Date(post.published_at).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' }) : 'New'}</p>
          {post.cover_image_url && <img src={post.cover_image_url} alt={`${post.title} article cover`} className="article-cover" />}
          <div className="article-body">{post.body.split(/\n\s*\n/).filter(Boolean).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        </article>
      )}
    </main>
  );
}
