import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ThemeProvider } from '../contexts/ThemeContext.jsx';
import { ThemeToggle } from '../components/common/ThemeToggle.jsx';

describe('ThemeToggle', () => {
  it('switches and persists the appearance preference', async () => {
    window.localStorage.setItem('aiwm-theme-v3', 'dark');
    render(<ThemeProvider><ThemeToggle /></ThemeProvider>);
    const toggle = screen.getByRole('button', { name: /switch to light theme/i });
    await userEvent.click(toggle);
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(window.localStorage.getItem('aiwm-theme-v3')).toBe('light');
  });
});
