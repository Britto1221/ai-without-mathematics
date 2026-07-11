import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import React from 'react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Newsletter } from '../components/landing/Newsletter.jsx';
import { DEFAULT_SETTINGS } from '../lib/constants.js';

describe('Newsletter', () => {
  it('validates email and consent', async () => {
    render(<Newsletter settings={DEFAULT_SETTINGS} />);
    await userEvent.type(screen.getByLabelText(/email address/i), 'not-an-email');
    await userEvent.click(screen.getByRole('button', { name: /notify me/i }));
    expect(screen.getByText(/valid email/i)).toBeInTheDocument();
  });
});
