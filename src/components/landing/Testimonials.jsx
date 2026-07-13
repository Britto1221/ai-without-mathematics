import React from 'react';
import { useEffect, useMemo, useState } from 'react';
import { Button } from '../common/Button.jsx';
import { supabase } from '../../lib/supabase.js';
import { trackEvent } from '../../lib/analytics.js';

function Stars({ rating, label }) {
  return (
    <span className="stars" aria-label={label || `${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => <span className={index < rating ? 'is-filled' : ''} aria-hidden="true" key={index}>{'\u2605'}</span>)}
    </span>
  );
}

export function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [form, setForm] = useState({ name: '', rating: 0, review: '', company: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [hoverRating, setHoverRating] = useState(0);
  const [activeReview, setActiveReview] = useState(0);
  const [reviewsPaused, setReviewsPaused] = useState(false);

  useEffect(() => {
    async function load() {
      if (!supabase) return;
      const { data } = await supabase
        .from('testimonials')
        .select('id,name,rating,review,featured,created_at')
        .eq('status', 'approved')
        .order('featured', { ascending: false })
        .order('created_at', { ascending: false })
        .limit(30);
      setTestimonials(data || []);
    }
    load();
  }, []);

  useEffect(() => {
    if (testimonials.length <= 2 || reviewsPaused) return undefined;
    const timer = window.setInterval(() => setActiveReview((current) => (current + 1) % testimonials.length), 4500);
    return () => window.clearInterval(timer);
  }, [reviewsPaused, testimonials.length]);

  const average = useMemo(() => testimonials.length
    ? (testimonials.reduce((total, item) => total + item.rating, 0) / testimonials.length).toFixed(1)
    : null, [testimonials]);
  const visibleReviews = useMemo(() => {
    if (testimonials.length <= 2) return testimonials;
    return [testimonials[activeReview], testimonials[(activeReview + 1) % testimonials.length]];
  }, [activeReview, testimonials]);

  async function submit(event) {
    event.preventDefault();
    setError('');
    setMessage('');
    if (form.name.trim().length < 2) return setError('Enter your name.');
    if (form.rating < 1 || form.rating > 5) return setError('Choose a rating from 1 to 5.');
    if (form.review.trim().length < 20) return setError('Write at least 20 characters about the book.');

    setLoading(true);
    try {
      const response = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error(data.error || 'Review submission failed.');
      trackEvent('testimonial_submit');
      setMessage(data.message);
      setForm({ name: '', rating: 0, review: '', company: '' });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="section testimonials-section" id="reviews" aria-labelledby="reviews-title">
      <div className="container">
        <div className="section-heading centered-heading">
          <p className="section-kicker">Reader Reviews</p>
          <h2 id="reviews-title">Read it. Rate it. Help the next reader decide.</h2>
          <p>Every review is moderated before it appears publicly. Ratings are never invented or pre-filled.</p>
        </div>

        <div className="reviews-layout">
          <div className="reviews-feed">
            {average && <div className="rating-summary"><strong>{average}</strong><div><Stars rating={Math.round(Number(average))} /><span>From {testimonials.length} published review{testimonials.length === 1 ? '' : 's'}</span></div></div>}
            {testimonials.length > 0 ? (
              <div className="testimonial-carousel" onMouseEnter={() => setReviewsPaused(true)} onMouseLeave={() => setReviewsPaused(false)} onFocusCapture={() => setReviewsPaused(true)} onBlurCapture={() => setReviewsPaused(false)}>
                <div className="testimonial-grid" key={activeReview}>
                {visibleReviews.map((item) => (
                  <article className="testimonial-card" key={item.id} tabIndex="0">
                    <Stars rating={item.rating} />
                    <blockquote>“{item.review}”</blockquote>
                    <footer><strong>{item.name}</strong><span>Verified website review</span></footer>
                  </article>
                ))}
                </div>
                {testimonials.length > 2 && <div className="review-dots" aria-label="Review carousel position">{testimonials.map((item, index) => <button type="button" className={index === activeReview ? 'is-active' : ''} aria-label={`Show review ${index + 1}`} onClick={() => setActiveReview(index)} key={item.id} />)}</div>}
              </div>
            ) : (
              <div className="no-reviews"><strong>No published reviews yet.</strong><p>Be the first reader to share a thoughtful review. It will appear after moderation.</p></div>
            )}
          </div>

          <form className="review-form" onSubmit={submit} noValidate>
            <div><p className="section-kicker">Your Review</p><h3>How useful was the book?</h3></div>
            <div className="rating-picker" role="group" aria-label="Book rating" onMouseLeave={() => setHoverRating(0)}>
              {[1, 2, 3, 4, 5].map((value) => (
                <button className={value <= (hoverRating || form.rating) ? 'is-active' : ''} type="button" aria-label={`${value} star${value === 1 ? '' : 's'}`} aria-pressed={value <= form.rating} onMouseEnter={() => setHoverRating(value)} onFocus={() => setHoverRating(value)} onBlur={() => setHoverRating(0)} onClick={() => setForm((current) => ({ ...current, rating: value }))} key={value}>{'\u2605'}</button>
              ))}
            </div>
            <label htmlFor="review-name">Name<input id="review-name" value={form.name} maxLength="60" onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} /></label>
            <label htmlFor="review-text">Review<textarea id="review-text" value={form.review} maxLength="600" onChange={(event) => setForm((current) => ({ ...current, review: event.target.value }))} placeholder="What became clearer or more practical after reading?" /></label>
            <label className="honeypot">Company<input tabIndex="-1" autoComplete="off" value={form.company} onChange={(event) => setForm((current) => ({ ...current, company: event.target.value }))} /></label>
            <Button type="submit" disabled={loading}>{loading ? 'Submitting...' : 'Submit for Review'}</Button>
            <p className={error ? 'form-error' : 'status-message'} aria-live="polite">{error || message}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
