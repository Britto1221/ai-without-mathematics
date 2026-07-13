import React from 'react';
import { Button } from '../common/Button.jsx';
import { EmptyState } from '../common/EmptyState.jsx';
import { SkeletonCards } from '../common/LoadingSpinner.jsx';
import { usePlatforms } from '../../hooks/usePlatforms.js';
import { trackEvent } from '../../lib/analytics.js';

export function PurchasePlatforms() {
  const { platforms, loading, error, retry } = usePlatforms();

  return (
    <section className="section section-tinted" id="buy" aria-labelledby="buy-title">
      <div className="container">
        <div className="section-heading" id="editions">
          <p className="section-kicker">Buy the Book</p>
          <h2 id="buy-title">Available Editions</h2>
          <p>Compare the currently configured publishing platforms and choose where to buy the book. Availability, formats, and prices may vary by platform and region.</p>
          <p className="context-links"><a href="#sample">Read a sample before choosing</a><a href="#faq">View frequently asked questions</a></p>
        </div>
        {loading && <SkeletonCards />}
        {!loading && error && <EmptyState title="Purchase links could not load" message={error} action={<Button type="button" onClick={retry}>Retry</Button>} />}
        {!loading && !error && platforms.length === 0 && <EmptyState title="Purchase links are being prepared" message="No active purchase platform is configured yet. Check back soon." />}
        {!loading && !error && platforms.length > 0 && (
          <div className="purchase-grid" data-count={Math.min(platforms.length, 3)}>
            {platforms.map((platform) => (
              <article className={`purchase-card ${platform.featured ? 'is-featured' : ''}`} key={platform.id}>
                {platform.featured && <span className="recommended">Recommended</span>}
                <div className="platform-top">
                  <span className="platform-icon">{platform.icon_text || platform.name.slice(0, 1)}</span>
                  <div><h3>{platform.name}</h3>{platform.badge && <span className="badge">{platform.badge}</span>}</div>
                </div>
                <p>{platform.description}</p>
                {platform.price_text && <p className="price">{platform.price_text}</p>}
                <a
                  className="button button-primary"
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('platform_purchase_click', {
                    platform_id: platform.id,
                    platform_name: platform.name,
                    format: platform.format || platform.badge
                  })}
                >
                  {platform.button_text}
                </a>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
