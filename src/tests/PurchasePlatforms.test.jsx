import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import React from 'react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { PurchasePlatforms } from '../components/landing/PurchasePlatforms.jsx';
import { filterRenderablePlatforms } from '../hooks/usePlatforms.js';

vi.mock('../hooks/usePlatforms.js', async () => {
  const actual = await vi.importActual('../hooks/usePlatforms.js');
  return {
    ...actual,
    usePlatforms: () => ({
      loading: false,
      error: '',
      retry: vi.fn(),
      platforms: actual.filterRenderablePlatforms([
        { id: '2', name: 'Kindle', url: 'https://example.com/kindle', enabled: true, sort_order: 2, featured: true, button_text: 'Buy Kindle', badge: 'Kindle', format: 'Kindle' },
        { id: '1', name: 'Amazon', url: 'https://example.com/amazon', enabled: true, sort_order: 1, featured: false, button_text: 'Buy Amazon', badge: 'Paperback', format: 'Paperback' },
        { id: '3', name: 'Disabled', url: 'https://example.com/off', enabled: false, sort_order: 3, button_text: 'Off' },
        { id: '4', name: 'Bad Url', url: 'http://example.com', enabled: true, sort_order: 4, button_text: 'Bad' }
      ])
    })
  };
});

vi.mock('../lib/analytics.js', () => ({ trackEvent: vi.fn() }));

describe('PurchasePlatforms', () => {
  it('filters enabled platforms with valid URLs and sorts them', () => {
    const result = filterRenderablePlatforms([
      { name: 'B', enabled: true, url: 'https://b.test', sort_order: 2 },
      { name: 'A', enabled: true, url: 'https://a.test', sort_order: 1 },
      { name: 'C', enabled: false, url: 'https://c.test', sort_order: 3 },
      { name: 'D', enabled: true, url: 'http://d.test', sort_order: 4 }
    ]);
    expect(result.map((item) => item.name)).toEqual(['A', 'B']);
  });

  it('renders featured treatment and calls analytics on purchase click', async () => {
    const analytics = await import('../lib/analytics.js');
    render(<PurchasePlatforms />);
    expect(screen.getAllByRole('link').filter((link) => link.target === '_blank').map((link) => link.textContent)).toEqual(['Buy Amazon', 'Buy Kindle']);
    expect(screen.getByText('Recommended')).toBeInTheDocument();
    await userEvent.click(screen.getByText('Buy Amazon'));
    expect(analytics.trackEvent).toHaveBeenCalledWith('platform_purchase_click', expect.objectContaining({ platform_name: 'Amazon' }));
  });
});
