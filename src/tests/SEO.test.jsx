import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { describe, expect, it, vi } from 'vitest';
import { HomePage } from '../pages/HomePage.jsx';
import { ThemeProvider } from '../contexts/ThemeContext.jsx';

vi.mock('../lib/analytics.js', () => ({ trackEvent: vi.fn() }));

describe('homepage SEO semantics', () => {
  it('renders one exact H1 and valid crawlable section links', () => {
    const { container } = render(<ThemeProvider><HomePage /></ThemeProvider>);
    const main = container.querySelector('main');
    const headings = [...main.querySelectorAll('h1,h2,h3')];
    const internalLinks = [...container.querySelectorAll('a[href^="#"]')];
    const missingTargets = internalLinks
      .map((link) => link.getAttribute('href'))
      .filter((href) => href !== '#' && !container.querySelector(href));

    expect(main.querySelectorAll('h1')).toHaveLength(1);
    expect(main.querySelector('h1')).toHaveTextContent('AI Without Mathematics');
    expect(main.querySelector('.hero-title-nowrap')).toHaveTextContent('Without Mathematics');
    expect(missingTargets).toEqual([]);
    expect(container.querySelectorAll('a[href^="/admin"],a[href^="/api"]')).toHaveLength(0);

    headings.slice(1).forEach((heading, index) => {
      const previousLevel = Number(headings[index].tagName.slice(1));
      const level = Number(heading.tagName.slice(1));
      expect(level).toBeLessThanOrEqual(previousLevel + 1);
    });
  });
});
