import React from 'react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase.js';
import { trackEvent } from '../../lib/analytics.js';

export function BlogSection() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function load() {
      if (!supabase) return;
      const { data } = await supabase
        .from('blog_posts')
        .select('id,title,slug,excerpt,cover_image_url,author_name,published_at')
        .eq('published', true)
        .order('published_at', { ascending: false })
        .limit(3);
      setPosts(data || []);
    }
    load();
  }, []);

  return (
    <section className="section blog-section section-tinted" id="blog" aria-labelledby="blog-title">
      <div className="container">
        <div className="section-heading centered-heading">
          <p className="section-kicker">From the Blog</p>
          <h2 id="blog-title">Articles About Understanding and Building AI</h2>
          <p>Read practical notes about modern AI for beginners, system design, retrieval, agents, evaluation, and applied workflows.</p>
        </div>

        {posts.length > 0 ? (
          <div className="blog-grid">
            {posts.map((post, index) => (
              <article className={`blog-card blog-accent-${(index % 3) + 1}`} key={post.id}>
                {post.cover_image_url ? <img src={post.cover_image_url} alt="" loading="lazy" /> : <div className="blog-motion" aria-hidden="true"><span /><span /><span /></div>}
                <div className="blog-card-body">
                  <p className="blog-meta">{post.published_at ? new Date(post.published_at).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : 'New'} · {post.author_name}</p>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <Link to={`/blog/${post.slug}`} onClick={() => trackEvent('blog_open', { source: post.slug })}>Read article <span aria-hidden="true">&rarr;</span></Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="blog-empty"><strong>Learning hub articles are available now.</strong><p>Visit the learning hub for practical AI guides.</p></div>
        )}
      </div>
    </section>
  );
}
