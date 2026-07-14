'use client';

import { usePlatforms } from '@/hooks/usePlatforms.js';
import { trackEvent } from '@/lib/analytics.js';

type Platform = {
  id: string;
  name: string;
  description: string;
  url: string;
  button_text?: string;
  badge?: string;
  icon_text?: string;
  price_text?: string;
  format?: string;
  featured?: boolean;
};

export function PurchasePlatformList() {
  const { platforms: rawPlatforms, loading, error, retry } = usePlatforms();
  const platforms = rawPlatforms as Platform[];

  if (loading) {
    return <p className="fine-print">Loading current marketplace links...</p>;
  }

  if (error) {
    return (
      <div className="empty-state">
        <strong>Purchase links could not load.</strong>
        <p>{error}</p>
        <button className="button button-secondary" type="button" onClick={retry}>
          Retry
        </button>
      </div>
    );
  }

  if (!platforms.length) {
    return (
      <div className="empty-state">
        <strong>Marketplace links are being prepared.</strong>
        <p>
          No active purchase platform is configured yet. Availability, prices and
          formats may vary by region once links are added.
        </p>
      </div>
    );
  }

  return (
    <div className="purchase-grid">
      {platforms.map((platform) => (
        <article className="purchase-card" key={platform.id}>
          {platform.featured ? <span className="recommended">Recommended</span> : null}
          <div className="platform-top">
            <span className="platform-icon">{platform.icon_text || platform.name.slice(0, 1)}</span>
            <div>
              <h3>{platform.name}</h3>
              {platform.badge ? <span className="badge">{platform.badge}</span> : null}
            </div>
          </div>
          <p>{platform.description}</p>
          {platform.price_text ? <p className="price">{platform.price_text}</p> : null}
          <a
            className="button button-primary"
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('platform_purchase_click', {
              platform_id: platform.id,
              platform_name: platform.name,
              format: platform.format || platform.badge || ''
            })}
          >
            {platform.button_text || 'View on Marketplace'}
          </a>
        </article>
      ))}
    </div>
  );
}
