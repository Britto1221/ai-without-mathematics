import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Testimonials } from '../components/landing/Testimonials.jsx';
import { BlogSection } from '../components/landing/BlogSection.jsx';

vi.mock('../lib/supabase.js', () => ({ supabase: null }));
vi.mock('../lib/analytics.js', () => ({ trackEvent: vi.fn() }));

describe('public content sections', () => {
  it('shows an honest empty review state and validates submissions', async () => {
    render(<Testimonials />);
    expect(screen.getByText(/no published reviews yet/i)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /submit for review/i }));
    expect(screen.getByText(/enter your name/i)).toBeInTheDocument();
  });

  it('shows the blog section without inventing posts', () => {
    render(<MemoryRouter><BlogSection /></MemoryRouter>);
    expect(screen.getByText(/learning hub articles are available now/i)).toBeInTheDocument();
  });
});
